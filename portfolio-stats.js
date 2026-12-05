
    import { initializeApp } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-app.js";
    import { getDatabase, ref, onValue, runTransaction } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-database.js";
    import { getAuth, signInAnonymously } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-auth.js";

    // Firebase sert ici aux STATS DE LA GALERIE.
    // Les compteurs sont volontairement isolés sous /galleryStats/.
    const firebaseConfig = {
      apiKey: "AIzaSyCoLA2gAWkq01_RZ32kx0DdAmfm5OhKAJE",
      authDomain: "stickmine-f0821.firebaseapp.com",
      databaseURL: "https://stickmine-f0821-default-rtdb.europe-west1.firebasedatabase.app/",
      projectId: "stickmine-f0821",
      storageBucket: "stickmine-f0821.firebasestorage.app",
      messagingSenderId: "1002684364137",
      appId: "1:1002684364137:web:e7f3ede75d6d057f2379f8",
      measurementId: "G-Y6D0F89FBP"
    };

    
const fmt = new Intl.NumberFormat('fr-FR');
const PROJECTS = [...new Set([...document.querySelectorAll('[data-game-link]')].map(link => link.dataset.gameLink))].map(slug => ({slug}));
    let db=null;
    let firebaseReady=false;

    function displayNumber(value) {
      const number=Number(value);
      return fmt.format(Number.isFinite(number)?number:0);
    }

    async function addOne(path) {
      return runTransaction(
        ref(db,path),
        current=>(Number(current)||0)+1,
        { applyLocally:true }
      );
    }

    function watch(path,elements) {
      if (!Array.isArray(elements)) elements=[elements];

      onValue(
        ref(db,path),
        snapshot=>{
          const text=displayNumber(snapshot.val());
          elements.forEach(el=>{
            if (el) {
              el.textContent=text;
              el.closest('.stats').hidden=false;
            }
          });
        },
        ()=>{
          elements.forEach(el=>{
            if (el) el.textContent='—';
          });
        }
      );
    }

    async function bootGalleryStats() {
      try {
        const app=initializeApp(firebaseConfig);
        const auth=getAuth(app);
        db=getDatabase(app);

        await signInAnonymously(auth);
        firebaseReady=true;

        watch(
          'galleryStats/site/visits',
          document.getElementById('site-visits')
        );

        watch(
          'galleryStats/site/visitors',
          document.getElementById('site-visitors')
        );

        // Affichage en temps réel des stats de chaque projet.
        for (const project of PROJECTS) {
          watch(
            `galleryStats/games/${project.slug}/players`,
            [...document.querySelectorAll(`[data-players="${project.slug}"]`)]
          );

          watch(
            `galleryStats/games/${project.slug}/launches`,
            [...document.querySelectorAll(`[data-launches="${project.slug}"]`)]
          );
        }
        // Une VISITE = un chargement de la page vitrine.
        if (document.body.dataset.countSite === 'true') addOne('galleryStats/site/visits').catch(()=>{});

        // Un VISITEUR = une première visite dans ce navigateur.
        const siteVisitorKey='sorens_games_gallery_visitor_v1';

        if (document.body.dataset.countSite === 'true' && !localStorage.getItem(siteVisitorKey)) {
          addOne('galleryStats/site/visitors')
            .then(()=>localStorage.setItem(siteVisitorKey,'1'))
            .catch(()=>{});
        }

      } catch (error) {
        console.warn('[Gallery Stats] Firebase indisponible :',error);
      }
    }

    async function countGameLaunch(slug) {
      if (!firebaseReady || !db) return;

      // Chaque clic = launch.
      const launchPromise=addOne(
        `galleryStats/games/${slug}/launches`
      );

      // Players = une seule fois par navigateur POUR CE JEU.
      const playerKey=`sorens_games_player_${slug}_v1`;
      let playerPromise=Promise.resolve();

      if (!localStorage.getItem(playerKey)) {
        playerPromise=addOne(
          `galleryStats/games/${slug}/players`
        ).then(()=>{
          localStorage.setItem(playerKey,'1');
        });
      }

      await Promise.allSettled([launchPromise,playerPromise]);
    }

    function installGameClickTracking() {
      document.addEventListener('click',async event=>{
        const link=event.target.closest('a[data-game-link]');
        if (!link) return;

        const slug=link.dataset.gameLink;

        // Nouveau tab / raccourci clavier : on compte sans casser le comportement.
        if (
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey ||
          event.altKey ||
          event.button===1
        ) {
          countGameLaunch(slug).catch(()=>{});
          return;
        }

        // Clic normal : petite attente pour sécuriser le compteur.
        event.preventDefault();

        const destination=link.href;

        try {
          await Promise.race([
            countGameLaunch(slug),
            new Promise(resolve=>setTimeout(resolve,250))
          ]);
        } catch {
          // A storage or counter failure must never block the game link.
        }

        window.location.href=destination;
      });
    }


installGameClickTracking();
bootGalleryStats();
