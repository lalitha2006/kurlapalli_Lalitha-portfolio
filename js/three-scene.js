/* =========================================================
   three-scene.js
   Portfolio 3D scenes
   ========================================================= */

(function () {
  "use strict";

  const isMobile = window.innerWidth < 900;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;


  /* =========================================================
     HERO 3D SCENE
     ========================================================= */

  function initHeroScene() {

    const canvas = document.getElementById("heroCanvas");

    if (!canvas || typeof THREE === "undefined") {
      return;
    }

    const container = canvas.parentElement.parentElement;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      45,
      1,
      0.1,
      100
    );

    camera.position.set(0, 0.15, 7);


    /* =======================================================
       RENDERER
       ======================================================= */

    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });

    renderer.setPixelRatio(
      Math.min(
        window.devicePixelRatio,
        isMobile ? 1.5 : 2
      )
    );


    /* =======================================================
       RESIZE
       ======================================================= */

    function resize() {

      const width = container.clientWidth;
      const height = container.clientHeight;

      if (width <= 0 || height <= 0) {
        return;
      }

      renderer.setSize(width, height, false);

      camera.aspect = width / height;

      camera.updateProjectionMatrix();
    }

    resize();

    window.addEventListener("resize", resize);


    /* =======================================================
       LIGHTING
       ======================================================= */

    const ambient = new THREE.AmbientLight(
      0x30304a,
      1.25
    );

    scene.add(ambient);


    const purpleLight = new THREE.PointLight(
      0x8b5cf6,
      22,
      20
    );

    purpleLight.position.set(1, 2, 3);

    scene.add(purpleLight);


    const blueLight = new THREE.PointLight(
      0x4f7fff,
      18,
      20
    );

    blueLight.position.set(4, -1, 2);

    scene.add(blueLight);


    const cyanLight = new THREE.PointLight(
      0x4fd1ff,
      12,
      16
    );

    cyanLight.position.set(1, 2, 3);

    scene.add(cyanLight);


    /* =======================================================
       MAIN HERO RIG

       IMPORTANT:
       Keep this position exactly as before.
       ======================================================= */

    const rig = new THREE.Group();

    rig.position.set(
      2.55,
      0,
      0
    );

    scene.add(rig);


    /* =======================================================
       ORBIT GROUP
       ======================================================= */

    const orbitGroup = new THREE.Group();

    orbitGroup.position.set(
      0,
      0,
      0
    );

    rig.add(orbitGroup);


    /* =======================================================
       CENTRAL AI CORE
       ======================================================= */

    const coreOuterGeometry =
      new THREE.SphereGeometry(
        0.42,
        32,
        32
      );

    const coreOuterMaterial =
      new THREE.MeshBasicMaterial({
        color: 0x8b5cf6,
        transparent: true,
        opacity: 0.88
      });

    const coreOuter =
      new THREE.Mesh(
        coreOuterGeometry,
        coreOuterMaterial
      );

    orbitGroup.add(coreOuter);


    /* =======================================================
       INNER CORE
       ======================================================= */

    const coreInnerGeometry =
      new THREE.SphereGeometry(
        0.22,
        32,
        32
      );

    const coreInnerMaterial =
      new THREE.MeshBasicMaterial({
        color: 0x4fd1ff
      });

    const coreInner =
      new THREE.Mesh(
        coreInnerGeometry,
        coreInnerMaterial
      );

    orbitGroup.add(coreInner);


    /* =======================================================
       CORE RINGS
       ======================================================= */

    const coreRingGeometry =
      new THREE.TorusGeometry(
        0.58,
        0.018,
        12,
        64
      );

    const coreRing =
      new THREE.Mesh(
        coreRingGeometry,
        new THREE.MeshBasicMaterial({
          color: 0x8b5cf6,
          transparent: true,
          opacity: 0.7
        })
      );

    coreRing.rotation.x =
      Math.PI / 2;

    orbitGroup.add(coreRing);


    const coreRing2 =
      new THREE.Mesh(
        coreRingGeometry.clone(),
        new THREE.MeshBasicMaterial({
          color: 0x4fd1ff,
          transparent: true,
          opacity: 0.5
        })
      );

    coreRing2.rotation.y =
      Math.PI / 2;

    orbitGroup.add(coreRing2);


    /* =======================================================
       ORBIT RING FUNCTION
       ======================================================= */

    function createOrbitRing(
      radius,
      rotationX,
      rotationY,
      rotationZ,
      opacity
    ) {

      const points = [];

      const segments = 160;

      for (
        let i = 0;
        i <= segments;
        i++
      ) {

        const angle =
          (i / segments) *
          Math.PI *
          2;

        points.push(
          new THREE.Vector3(
            Math.cos(angle) * radius,
            Math.sin(angle) * radius,
            0
          )
        );
      }

      const geometry =
        new THREE.BufferGeometry()
          .setFromPoints(points);

      const material =
        new THREE.LineBasicMaterial({
          color: 0x7467ff,
          transparent: true,
          opacity: opacity
        });

      const ring =
        new THREE.Line(
          geometry,
          material
        );

      ring.rotation.x =
        rotationX;

      ring.rotation.y =
        rotationY;

      ring.rotation.z =
        rotationZ;

      orbitGroup.add(ring);

      return ring;
    }


    /* =======================================================
       EXISTING ORBIT SIZES
       DO NOT CHANGE
       ======================================================= */

    const orbit1 =
      createOrbitRing(
        2.25,
        Math.PI * 0.32,
        0,
        0,
        0.35
      );

    const orbit2 =
      createOrbitRing(
        2.00,
        Math.PI * 0.58,
        Math.PI * 0.10,
        0,
        0.30
      );

    const orbit3 =
      createOrbitRing(
        1.48,
        Math.PI * 0.75,
        -Math.PI * 0.15,
        0,
        0.25
      );


    /* =======================================================
       TECHNOLOGY LOGOS

       ONLY LOGOS.
       NO "JAVA", "PYTHON", "HTML", ETC. TEXT.

       Technologies:
       Java
       Python
       HTML5
       CSS3
       React
       MySQL
       Git
       ======================================================= */

    const technologyObjects = [];

    const technologyData = [
  {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg"
  },
  {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
  },
  {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg"
  },
  {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg"
  },
  {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
  },
  {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg"
  },
  {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg"
  },
  {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
  }
];


    /* =======================================================
       CREATE LOGO CARD
       ======================================================= */

    function createTechnologyLogoCard(data) {

      const canvasLogo =
        document.createElement("canvas");

      canvasLogo.width = 256;
      canvasLogo.height = 256;

      const ctx =
        canvasLogo.getContext("2d");


      /* -----------------------------------------------------
         GLASS BACKGROUND
         ----------------------------------------------------- */

      const background =
        ctx.createLinearGradient(
          20,
          20,
          236,
          236
        );

      background.addColorStop(
        0,
        "rgba(38, 31, 72, 0.92)"
      );

      background.addColorStop(
        1,
        "rgba(12, 12, 28, 0.88)"
      );

      ctx.fillStyle =
        background;

      ctx.beginPath();

      ctx.roundRect(
        25,
        25,
        206,
        206,
        25
      );

      ctx.fill();


      /* -----------------------------------------------------
         BORDER
         ----------------------------------------------------- */

      ctx.strokeStyle =
        "rgba(150, 130, 255, 0.55)";

      ctx.lineWidth = 2;

      ctx.stroke();


      /* -----------------------------------------------------
         LOGO IMAGE
         ----------------------------------------------------- */

      const image =
        new Image();

      image.crossOrigin =
        "anonymous";


      const texture =
        new THREE.CanvasTexture(
          canvasLogo
        );

      texture.needsUpdate = true;


      image.onload = function () {

        const maxWidth = 135;
        const maxHeight = 135;

        const scale =
          Math.min(
            maxWidth / image.width,
            maxHeight / image.height
          );

        const width =
          image.width * scale;

        const height =
          image.height * scale;

        const x =
          (256 - width) / 2;

        const y =
          (256 - height) / 2;


        ctx.save();

        ctx.shadowColor =
          "rgba(255,255,255,0.35)";

        ctx.shadowBlur = 18;


        ctx.drawImage(
          image,
          x,
          y,
          width,
          height
        );


        ctx.restore();

        texture.needsUpdate = true;
      };


      image.onerror = function () {

        console.warn(
          "Technology logo could not be loaded:",
          data.logo
        );

      };


      image.src =
        data.logo;


      /* -----------------------------------------------------
         SPRITE
         ----------------------------------------------------- */

      const material =
        new THREE.SpriteMaterial({
          map: texture,
          transparent: true,
          depthWrite: false
        });


      const sprite =
        new THREE.Sprite(
          material
        );


      sprite.scale.set(
        0.68,
        0.68,
        1
      );


      return sprite;
    }


    /* =======================================================
       PLACE LOGOS AROUND THE SAME ORBIT
       ======================================================= */

    technologyData.forEach(
      (technology, index) => {

        const logo =
          createTechnologyLogoCard(
            technology
          );


        /*
           Same orbit radius as the
           previous skill-card version.
        */

        logo.userData.angle =
          (
            index /
            technologyData.length
          ) *
          Math.PI *
          2;


        logo.userData.radius =
          1.95;


        logo.userData.speed =
          0.16;


        logo.userData.phase =
          index * 0.65;


        orbitGroup.add(
          logo
        );


        technologyObjects.push(
          logo
        );
      }
    );


    /* =======================================================
       SMALL ORBITING DOTS
       ======================================================= */

    const dotGeometry =
      new THREE.SphereGeometry(
        0.045,
        12,
        12
      );

    const dotMaterial =
      new THREE.MeshBasicMaterial({
        color: 0x4fd1ff
      });

    const orbitDots = [];


    for (
      let i = 0;
      i < 6;
      i++
    ) {

      const dot =
        new THREE.Mesh(
          dotGeometry,
          dotMaterial
        );


      dot.userData.angle =
        (
          i / 6
        ) *
        Math.PI *
        2;


      dot.userData.radius =
        2.55;


      dot.userData.phase =
        i * 0.5;


      orbitGroup.add(
        dot
      );


      orbitDots.push(
        dot
      );
    }


    /* =======================================================
       HERO PARTICLES / STARS
       ======================================================= */

    const particleCount =
      isMobile
        ? 90
        : 220;

    const particleGeometry =
      new THREE.BufferGeometry();

    const positions =
      new Float32Array(
        particleCount * 3
      );


    for (
      let i = 0;
      i < particleCount;
      i++
    ) {

      const radius =
        3 +
        Math.random() * 3.5;

      const angle =
        Math.random() *
        Math.PI *
        2;

      const height =
        (
          Math.random() -
          0.5
        ) * 5;


      positions[i * 3] =
        Math.cos(angle) *
        radius;


      positions[i * 3 + 1] =
        height;


      positions[i * 3 + 2] =
        Math.sin(angle) *
        radius;
    }


    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(
        positions,
        3
      )
    );


    const particleMaterial =
      new THREE.PointsMaterial({
        color: 0x9d8bff,
        size: 0.035,
        transparent: true,
        opacity: 0.6,
        sizeAttenuation: true
      });


    const particles =
      new THREE.Points(
        particleGeometry,
        particleMaterial
      );


    scene.add(
      particles
    );


    /* =======================================================
       MOUSE INTERACTION
       ======================================================= */

    let targetRotY = 0;
    let targetRotX = 0;


    window.addEventListener(
      "mousemove",
      (event) => {

        const mouseX =
          (
            event.clientX /
            window.innerWidth
          ) * 2 - 1;


        const mouseY =
          (
            event.clientY /
            window.innerHeight
          ) * 2 - 1;


        targetRotY =
          mouseX * 0.18;


        targetRotX =
          mouseY * 0.08;
      }
    );


    /* =======================================================
       ANIMATION
       ======================================================= */

    const clock =
      new THREE.Clock();


    function animate() {

      requestAnimationFrame(
        animate
      );


      const time =
        clock.getElapsedTime();


      if (!reducedMotion) {

        /* ---------------------------------------------------
           MOUSE PARALLAX
           --------------------------------------------------- */

        rig.rotation.y +=
          (
            targetRotY -
            rig.rotation.y
          ) * 0.035;


        rig.rotation.x +=
          (
            -targetRotX * 0.3 -
            rig.rotation.x
          ) * 0.035;


        /* ---------------------------------------------------
           GENTLE FLOATING
           --------------------------------------------------- */

        rig.position.y =
          Math.sin(
            time * 0.45
          ) * 0.06;


        /* ---------------------------------------------------
           WHOLE ORBIT MOVEMENT
           --------------------------------------------------- */

        orbitGroup.rotation.y +=
          0.0012;


        orbitGroup.rotation.z =
          Math.sin(
            time * 0.18
          ) * 0.025;


        /* ---------------------------------------------------
           ORBIT RINGS
           --------------------------------------------------- */

        orbit1.rotation.z +=
          0.001;


        orbit2.rotation.z -=
          0.0014;


        orbit3.rotation.z +=
          0.0018;


        /* ---------------------------------------------------
           CENTRAL CORE PULSE
           --------------------------------------------------- */

        const pulse =
          1 +
          Math.sin(
            time * 1.5
          ) * 0.08;


        coreOuter.scale.set(
          pulse,
          pulse,
          pulse
        );


        const innerPulse =
          1 +
          Math.sin(
            time * 2
          ) * 0.12;


        coreInner.scale.set(
          innerPulse,
          innerPulse,
          innerPulse
        );


        /* ---------------------------------------------------
           CORE RINGS
           --------------------------------------------------- */

        coreRing.rotation.z +=
          0.015;


        coreRing2.rotation.x +=
          0.012;


        /* ---------------------------------------------------
           TECHNOLOGY LOGOS

           They travel around the same orbit.
           --------------------------------------------------- */

        technologyObjects.forEach(
          (logo) => {

            const angle =
              logo.userData.angle +
              time *
              logo.userData.speed;


            const radius =
              logo.userData.radius;


            logo.position.x =
              Math.cos(angle) *
              radius;


            logo.position.y =
              Math.sin(angle) *
              radius;


            logo.position.y +=
              Math.sin(
                time * 0.75 +
                logo.userData.phase
              ) * 0.035;


            /*
               Keep logo cards facing
               the user.
            */

            logo.quaternion.copy(
              camera.quaternion
            );
          }
        );


        /* ---------------------------------------------------
           ORBITING DOTS
           --------------------------------------------------- */

        orbitDots.forEach(
          (dot) => {

            const angle =
              dot.userData.angle +
              time * 0.35;


            const radius =
              dot.userData.radius;


            dot.position.x =
              Math.cos(angle) *
              radius;


            dot.position.y =
              Math.sin(angle) *
              radius;


            dot.position.z =
              Math.sin(
                angle * 2
              ) * 0.18;
          }
        );


        /* ---------------------------------------------------
           PARTICLES
           --------------------------------------------------- */

        particles.rotation.y +=
          0.0005;


        particles.rotation.x +=
          0.00008;


        /* ---------------------------------------------------
           LIGHT BREATHING
           --------------------------------------------------- */

        purpleLight.intensity =
          20 +
          Math.sin(
            time * 1.3
          ) * 3;


        blueLight.intensity =
          16 +
          Math.cos(
            time * 1.1
          ) * 2;
      }


      renderer.render(
        scene,
        camera
      );
    }


    animate();


    /* =======================================================
       PERFORMANCE
       ======================================================= */

    const observer =
      new IntersectionObserver(
        (entries) => {

          entries.forEach(
            (entry) => {

              renderer.domElement.style.visibility =
                entry.isIntersecting
                  ? "visible"
                  : "hidden";
            }
          );
        },
        {
          threshold: 0.05
        }
      );


    observer.observe(
      container
    );
  }


  /* =========================================================
     PROJECT MINI CANVASES
     ========================================================= */

  function initProjectCanvas(
    canvasId,
    config
  ) {

    const canvas =
      document.getElementById(
        canvasId
      );


    if (
      !canvas ||
      typeof THREE === "undefined"
    ) {
      return null;
    }


    const scene =
      new THREE.Scene();


    const camera =
      new THREE.PerspectiveCamera(
        50,
        1,
        0.1,
        50
      );


    camera.position.set(
      0,
      0,
      5
    );


    const renderer =
      new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true
      });


    renderer.setPixelRatio(
      Math.min(
        window.devicePixelRatio,
        1.75
      )
    );


    function resize() {

      const width =
        canvas.parentElement.clientWidth;

      const height =
        canvas.parentElement.clientHeight;


      renderer.setSize(
        width,
        height,
        false
      );


      camera.aspect =
        width / height;


      camera.updateProjectionMatrix();
    }


    resize();


    window.addEventListener(
      "resize",
      resize
    );


    const ambient =
      new THREE.AmbientLight(
        0x3a3a55,
        1.4
      );

    scene.add(
      ambient
    );


    const key =
      new THREE.PointLight(
        config.color1,
        14,
        15
      );


    key.position.set(
      -2,
      2,
      3
    );


    scene.add(
      key
    );


    const key2 =
      new THREE.PointLight(
        config.color2,
        10,
        15
      );


    key2.position.set(
      2,
      -1,
      2
    );


    scene.add(
      key2
    );


    const group =
      new THREE.Group();


    scene.add(
      group
    );


    config.build(
      group,
      THREE
    );


    let hovered = false;


    canvas.addEventListener(
      "mouseenter",
      () => {
        hovered = true;
      }
    );


    canvas.addEventListener(
      "mouseleave",
      () => {
        hovered = false;
      }
    );


    const clock =
      new THREE.Clock();


    function animate() {

      requestAnimationFrame(
        animate
      );


      const time =
        clock.getElapsedTime();


      if (!reducedMotion) {

        group.rotation.y =
          time * 0.25 +
          (
            hovered
              ? Math.sin(
                  time * 2
                ) * 0.1
              : 0
          );


        group.position.y =
          Math.sin(
            time * 0.7
          ) * 0.08;
      }


      renderer.render(
        scene,
        camera
      );
    }


    animate();


    return {
      renderer,
      scene
    };
  }


  /* =========================================================
     PROJECT SCENES
     ========================================================= */

  function initProjectScenes() {


    /* =======================================================
       01 SENTINELCORE
       ======================================================= */

    initProjectCanvas(
      "projectCanvas0",
      {

        color1: 0x8b5cf6,
        color2: 0x4fd1ff,


        build: (
          group,
          T
        ) => {

          const panelMat =
            (
              color,
              opacity
            ) =>
              new T.MeshStandardMaterial({
                color,
                metalness: 0.6,
                roughness: 0.3,
                transparent: true,
                opacity
              });


          const base =
            new T.Mesh(
              new T.BoxGeometry(
                2.6,
                1.7,
                0.06
              ),
              panelMat(
                0x141420,
                0.9
              )
            );


          group.add(
            base
          );


          for (
            let i = 0;
            i < 4;
            i++
          ) {

            const bar =
              new T.Mesh(
                new T.BoxGeometry(
                  2.1,
                  0.16,
                  0.04
                ),
                panelMat(
                  i % 2 === 0
                    ? 0x8b5cf6
                    : 0x4fd1ff,
                  0.85
                )
              );


            bar.position.set(
              0,
              0.6 -
                i * 0.35,
              0.06
            );


            group.add(
              bar
            );
          }


          const chip =
            new T.Mesh(
              new T.CylinderGeometry(
                0.35,
                0.35,
                0.06,
                32
              ),
              panelMat(
                0x4f7fff,
                0.9
              )
            );


          chip.rotation.x =
            Math.PI / 2;


          chip.position.set(
            0.9,
            -0.85,
            0.3
          );


          group.add(
            chip
          );
        }
      }
    );


    /* =======================================================
       02 CITIZEN GRIEVANCE
       ======================================================= */

    initProjectCanvas(
      "projectCanvas1",
      {

        color1: 0x4f7fff,
        color2: 0x4fd1ff,


        build: (
          group,
          T
        ) => {

          const doc =
            new T.Mesh(
              new T.BoxGeometry(
                1.6,
                2.1,
                0.05
              ),
              new T.MeshStandardMaterial({
                color: 0x14142a,
                metalness: 0.5,
                roughness: 0.4
              })
            );


          group.add(
            doc
          );


          for (
            let i = 0;
            i < 5;
            i++
          ) {

            const line =
              new T.Mesh(
                new T.BoxGeometry(
                  1.15 -
                    (i % 2) * 0.3,
                  0.09,
                  0.03
                ),
                new T.MeshStandardMaterial({
                  color:
                    i === 0
                      ? 0x4fd1ff
                      : 0x8b8bd0,
                  metalness: 0.3,
                  roughness: 0.5
                })
              );


            line.position.set(
              -0.1,
              0.75 -
                i * 0.32,
              0.05
            );


            group.add(
              line
            );
          }


          const badge =
            new T.Mesh(
              new T.TorusGeometry(
                0.32,
                0.06,
                16,
                32
              ),
              new T.MeshStandardMaterial({
                color: 0x4f7fff,
                metalness: 0.7,
                roughness: 0.2
              })
            );


          badge.position.set(
            0.85,
            0.9,
            0.15
          );


          group.add(
            badge
          );


          const pin =
            new T.Mesh(
              new T.ConeGeometry(
                0.12,
                0.4,
                16
              ),
              new T.MeshStandardMaterial({
                color: 0x4fd1ff,
                metalness: 0.6,
                roughness: 0.25
              })
            );


          pin.position.set(
            -0.9,
            -0.9,
            0.2
          );


          pin.rotation.z =
            Math.PI;


          group.add(
            pin
          );
        }
      }
    );


    /* =======================================================
       03 FAKE NEWS DETECTION
       ======================================================= */

    initProjectCanvas(
      "projectCanvas2",
      {

        color1: 0x8b5cf6,
        color2: 0xff6b6b,


        build: (
          group,
          T
        ) => {

          const article =
            new T.Mesh(
              new T.BoxGeometry(
                1.5,
                1.9,
                0.05
              ),
              new T.MeshStandardMaterial({
                color: 0x151522,
                metalness: 0.4,
                roughness: 0.5
              })
            );


          article.position.x =
            -0.5;


          group.add(
            article
          );


          for (
            let i = 0;
            i < 6;
            i++
          ) {

            const line =
              new T.Mesh(
                new T.BoxGeometry(
                  1.05 -
                    (i % 3) * 0.25,
                  0.07,
                  0.02
                ),
                new T.MeshStandardMaterial({
                  color: 0x8888a8
                })
              );


            line.position.set(
              -0.55,
              0.7 -
                i * 0.24,
              0.05
            );


            group.add(
              line
            );
          }


          const scanRing =
            new T.Mesh(
              new T.TorusGeometry(
                0.5,
                0.02,
                16,
                48
              ),
              new T.MeshBasicMaterial({
                color: 0x8b5cf6,
                transparent: true,
                opacity: 0.8
              })
            );


          scanRing.position.set(
            0.55,
            0,
            0.3
          );


          group.add(
            scanRing
          );


          const core =
            new T.Mesh(
              new T.IcosahedronGeometry(
                0.32,
                1
              ),
              new T.MeshStandardMaterial({
                color: 0x4fd1ff,
                metalness: 0.7,
                roughness: 0.15,
                wireframe: true
              })
            );


          core.position.set(
            0.55,
            0,
            0.3
          );


          group.add(
            core
          );


          group.userData.scanRing =
            scanRing;
        }
      }
    );
  }


  /* =========================================================
     START
     ========================================================= */

     /* =========================================================
   ABOUT MOVING PARTICLES
   ========================================================= */

/* =========================================================
   ABOUT MOVING PARTICLES
   Same 3D particle style as the Home page
   ========================================================= */

function initAboutParticles() {

  const canvas = document.getElementById("aboutParticles");

  if (!canvas || typeof THREE === "undefined") {
    return;
  }

  const section = canvas.parentElement;

  if (!section) {
    return;
  }

  const isMobile = window.innerWidth < 900;

  /* ---------------- SCENE ---------------- */

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    45,
    1,
    0.1,
    100
  );

  camera.position.set(0, 0, 7);


  /* ---------------- RENDERER ---------------- */

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance"
  });

  renderer.setPixelRatio(
    Math.min(
      window.devicePixelRatio,
      isMobile ? 1.5 : 2
    )
  );


  /* ---------------- RESIZE ---------------- */

  function resize() {

    const width = section.clientWidth;
    const height = section.clientHeight;

    if (width <= 0 || height <= 0) {
      return;
    }

    renderer.setSize(
      width,
      height,
      false
    );

    camera.aspect =
      width / height;

    camera.updateProjectionMatrix();
  }

  resize();

  window.addEventListener(
    "resize",
    resize
  );


  /* ---------------- PARTICLES ---------------- */

  const particleCount =
    isMobile ? 90 : 220;

  const particleGeometry =
    new THREE.BufferGeometry();

  const positions =
    new Float32Array(
      particleCount * 3
    );


  for (
    let i = 0;
    i < particleCount;
    i++
  ) {

    const radius =
      3 +
      Math.random() * 3.5;

    const angle =
      Math.random() *
      Math.PI *
      2;

    const height =
      (
        Math.random() -
        0.5
      ) * 5;


    positions[i * 3] =
      Math.cos(angle) *
      radius;

    positions[i * 3 + 1] =
      height;

    positions[i * 3 + 2] =
      Math.sin(angle) *
      radius;
  }


  particleGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(
      positions,
      3
    )
  );


  const particleMaterial =
    new THREE.PointsMaterial({
      color: 0x9d8bff,
      size: 0.035,
      transparent: true,
      opacity: 0.6,
      sizeAttenuation: true
    });


  const particles =
    new THREE.Points(
      particleGeometry,
      particleMaterial
    );


  scene.add(particles);


  /* ---------------- SUBTLE BLUE PARTICLES ---------------- */

  const blueGeometry =
    new THREE.BufferGeometry();

  const bluePositions =
    new Float32Array(
      45 * 3
    );


  for (
    let i = 0;
    i < 45;
    i++
  ) {

    const radius =
      3 +
      Math.random() * 3.5;

    const angle =
      Math.random() *
      Math.PI *
      2;

    bluePositions[i * 3] =
      Math.cos(angle) *
      radius;

    bluePositions[i * 3 + 1] =
      (
        Math.random() -
        0.5
      ) * 5;

    bluePositions[i * 3 + 2] =
      Math.sin(angle) *
      radius;
  }


  blueGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(
      bluePositions,
      3
    )
  );


  const blueMaterial =
    new THREE.PointsMaterial({
      color: 0x4fd1ff,
      size: 0.045,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true
    });


  const blueParticles =
    new THREE.Points(
      blueGeometry,
      blueMaterial
    );


  scene.add(blueParticles);


  /* ---------------- ANIMATION ---------------- */

  const clock =
    new THREE.Clock();


  function animate() {

    requestAnimationFrame(
      animate
    );

    const time =
      clock.getElapsedTime();


    particles.rotation.y +=
      0.0005;

    particles.rotation.x +=
      0.00008;


    blueParticles.rotation.y -=
      0.00035;

    blueParticles.rotation.x +=
      0.00005;


    /* Gentle floating movement */

    particles.position.y =
      Math.sin(
        time * 0.25
      ) * 0.04;

    blueParticles.position.y =
      Math.cos(
        time * 0.22
      ) * 0.05;


    renderer.render(
      scene,
      camera
    );
  }


  animate();
}


/* =========================================================
   START EVERYTHING
   ========================================================= */

/* =========================================================
   EDUCATION MOVING PARTICLES
   Same subtle 3D style as About
   Home is completely untouched
   ========================================================= */

function initEducationParticles() {

  const canvas =
    document.getElementById("educationParticles");

  if (!canvas || typeof THREE === "undefined") {
    return;
  }

  const section = canvas.parentElement;

  if (!section) {
    return;
  }

  const isMobile =
    window.innerWidth < 900;

  /* ---------------- SCENE ---------------- */

  const scene =
    new THREE.Scene();

  const camera =
    new THREE.PerspectiveCamera(
      45,
      1,
      0.1,
      100
    );

  camera.position.set(
    0,
    0,
    7
  );


  /* ---------------- RENDERER ---------------- */

  const renderer =
    new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });

  renderer.setPixelRatio(
    Math.min(
      window.devicePixelRatio,
      isMobile ? 1.5 : 2
    )
  );


  /* ---------------- RESIZE ---------------- */

  function resize() {

    const width =
      section.clientWidth;

    const height =
      section.clientHeight;

    if (width <= 0 || height <= 0) {
      return;
    }

    renderer.setSize(
      width,
      height,
      false
    );

    camera.aspect =
      width / height;

    camera.updateProjectionMatrix();
  }

  resize();

  window.addEventListener(
    "resize",
    resize
  );


  /* =========================================================
     PURPLE PARTICLES
     ========================================================= */

  const particleCount =
    isMobile ? 70 : 170;

  const particleGeometry =
    new THREE.BufferGeometry();

  const positions =
    new Float32Array(
      particleCount * 3
    );


  for (
    let i = 0;
    i < particleCount;
    i++
  ) {

    const radius =
      3 +
      Math.random() * 3.2;

    const angle =
      Math.random() *
      Math.PI *
      2;

    const height =
      (
        Math.random() -
        0.5
      ) * 5;


    positions[i * 3] =
      Math.cos(angle) *
      radius;

    positions[i * 3 + 1] =
      height;

    positions[i * 3 + 2] =
      Math.sin(angle) *
      radius;
  }


  particleGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(
      positions,
      3
    )
  );


  const particleMaterial =
    new THREE.PointsMaterial({
      color: 0x9d8bff,
      size: 0.032,
      transparent: true,
      opacity: 0.52,
      sizeAttenuation: true
    });


  const particles =
    new THREE.Points(
      particleGeometry,
      particleMaterial
    );

  scene.add(particles);


  /* =========================================================
     CYAN PARTICLES
     ========================================================= */

  const blueCount =
    isMobile ? 20 : 45;

  const blueGeometry =
    new THREE.BufferGeometry();

  const bluePositions =
    new Float32Array(
      blueCount * 3
    );


  for (
    let i = 0;
    i < blueCount;
    i++
  ) {

    const radius =
      3 +
      Math.random() * 3.2;

    const angle =
      Math.random() *
      Math.PI *
      2;


    bluePositions[i * 3] =
      Math.cos(angle) *
      radius;

    bluePositions[i * 3 + 1] =
      (
        Math.random() -
        0.5
      ) * 5;

    bluePositions[i * 3 + 2] =
      Math.sin(angle) *
      radius;
  }


  blueGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(
      bluePositions,
      3
    )
  );


  const blueMaterial =
    new THREE.PointsMaterial({
      color: 0x4fd1ff,
      size: 0.038,
      transparent: true,
      opacity: 0.48,
      sizeAttenuation: true
    });


  const blueParticles =
    new THREE.Points(
      blueGeometry,
      blueMaterial
    );

  scene.add(blueParticles);


  /* =========================================================
     ANIMATION
     ========================================================= */

  const clock =
    new THREE.Clock();


  function animate() {

    requestAnimationFrame(
      animate
    );

    const time =
      clock.getElapsedTime();


    particles.rotation.y +=
      0.00035;

    particles.rotation.x +=
      0.00006;


    blueParticles.rotation.y -=
      0.00025;

    blueParticles.rotation.x +=
      0.00004;


    particles.position.y =
      Math.sin(
        time * 0.25
      ) * 0.035;


    blueParticles.position.y =
      Math.cos(
        time * 0.22
      ) * 0.04;


    renderer.render(
      scene,
      camera
    );
  }


  animate();
}


/* =========================================================
   START EVERYTHING
   ========================================================= */
/* =========================================================
   SKILLS MOVING PARTICLES
   Same subtle particle style as About + Education
   No waves / no orbit rings
   ========================================================= */

function initSkillsParticles() {

  const canvas =
    document.getElementById("skillsParticles");

  if (!canvas || typeof THREE === "undefined") {
    return;
  }

  const section = canvas.parentElement;

  if (!section) {
    return;
  }

  const isMobile =
    window.innerWidth < 900;


  /* ---------------- SCENE ---------------- */

  const scene =
    new THREE.Scene();


  const camera =
    new THREE.PerspectiveCamera(
      45,
      1,
      0.1,
      100
    );

  camera.position.set(
    0,
    0,
    7
  );


  /* ---------------- RENDERER ---------------- */

  const renderer =
    new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });

  renderer.setPixelRatio(
    Math.min(
      window.devicePixelRatio,
      isMobile ? 1.5 : 2
    )
  );


  /* ---------------- RESIZE ---------------- */

  function resize() {

    const width =
      section.clientWidth;

    const height =
      section.clientHeight;

    if (width <= 0 || height <= 0) {
      return;
    }

    renderer.setSize(
      width,
      height,
      false
    );

    camera.aspect =
      width / height;

    camera.updateProjectionMatrix();
  }

  resize();

  window.addEventListener(
    "resize",
    resize
  );


  /* =========================================================
     PURPLE PARTICLES
     ========================================================= */

  const particleCount =
    isMobile ? 70 : 170;

  const particleGeometry =
    new THREE.BufferGeometry();

  const positions =
    new Float32Array(
      particleCount * 3
    );


  for (
    let i = 0;
    i < particleCount;
    i++
  ) {

    const radius =
      3 +
      Math.random() * 3.2;

    const angle =
      Math.random() *
      Math.PI *
      2;

    const height =
      (
        Math.random() -
        0.5
      ) * 5;


    positions[i * 3] =
      Math.cos(angle) *
      radius;

    positions[i * 3 + 1] =
      height;

    positions[i * 3 + 2] =
      Math.sin(angle) *
      radius;
  }


  particleGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(
      positions,
      3
    )
  );


  const particleMaterial =
    new THREE.PointsMaterial({
      color: 0x9d8bff,
      size: 0.032,
      transparent: true,
      opacity: 0.52,
      sizeAttenuation: true
    });


  const particles =
    new THREE.Points(
      particleGeometry,
      particleMaterial
    );

  scene.add(particles);


  /* =========================================================
     CYAN PARTICLES
     ========================================================= */

  const blueCount =
    isMobile ? 20 : 45;

  const blueGeometry =
    new THREE.BufferGeometry();

  const bluePositions =
    new Float32Array(
      blueCount * 3
    );


  for (
    let i = 0;
    i < blueCount;
    i++
  ) {

    const radius =
      3 +
      Math.random() * 3.2;

    const angle =
      Math.random() *
      Math.PI *
      2;


    bluePositions[i * 3] =
      Math.cos(angle) *
      radius;

    bluePositions[i * 3 + 1] =
      (
        Math.random() -
        0.5
      ) * 5;

    bluePositions[i * 3 + 2] =
      Math.sin(angle) *
      radius;
  }


  blueGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(
      bluePositions,
      3
    )
  );


  const blueMaterial =
    new THREE.PointsMaterial({
      color: 0x4fd1ff,
      size: 0.038,
      transparent: true,
      opacity: 0.48,
      sizeAttenuation: true
    });


  const blueParticles =
    new THREE.Points(
      blueGeometry,
      blueMaterial
    );

  scene.add(blueParticles);


  /* =========================================================
     ANIMATION
     ========================================================= */

  const clock =
    new THREE.Clock();


  function animate() {

    requestAnimationFrame(
      animate
    );

    const time =
      clock.getElapsedTime();


    particles.rotation.y +=
      0.00035;

    particles.rotation.x +=
      0.00006;


    blueParticles.rotation.y -=
      0.00025;

    blueParticles.rotation.x +=
      0.00004;


    particles.position.y =
      Math.sin(
        time * 0.25
      ) * 0.035;


    blueParticles.position.y =
      Math.cos(
        time * 0.22
      ) * 0.04;


    renderer.render(
      scene,
      camera
    );
  }


  animate();
}
/* =========================================================
   PROJECTS MOVING PARTICLES
   Same subtle style as Education + Skills
   ========================================================= */

function initProjectsParticles() {

  const canvas = document.getElementById("projectsParticles");

  if (!canvas || typeof THREE === "undefined") {
    return;
  }

  const section = canvas.parentElement;

  if (!section) {
    return;
  }

  const isMobile = window.innerWidth < 900;

  /* ---------------- SCENE ---------------- */

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    45,
    1,
    0.1,
    100
  );

  camera.position.set(0, 0, 7);


  /* ---------------- RENDERER ---------------- */

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance"
  });

  renderer.setPixelRatio(
    Math.min(
      window.devicePixelRatio,
      isMobile ? 1.5 : 2
    )
  );


  /* ---------------- RESIZE ---------------- */

  function resize() {

    const width = section.clientWidth;
    const height = section.clientHeight;

    if (width <= 0 || height <= 0) {
      return;
    }

    renderer.setSize(
      width,
      height,
      false
    );

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  resize();

  window.addEventListener(
    "resize",
    resize
  );


  /* =========================================================
     PURPLE PARTICLES
     ========================================================= */

  const particleCount =
    isMobile ? 70 : 170;

  const particleGeometry =
    new THREE.BufferGeometry();

  const positions =
    new Float32Array(
      particleCount * 3
    );


  for (
    let i = 0;
    i < particleCount;
    i++
  ) {

    const radius =
      3 +
      Math.random() * 3.2;

    const angle =
      Math.random() *
      Math.PI *
      2;

    const height =
      (
        Math.random() - 0.5
      ) * 5;


    positions[i * 3] =
      Math.cos(angle) * radius;

    positions[i * 3 + 1] =
      height;

    positions[i * 3 + 2] =
      Math.sin(angle) * radius;
  }


  particleGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(
      positions,
      3
    )
  );


  const particleMaterial =
    new THREE.PointsMaterial({
      color: 0x9d8bff,
      size: 0.032,
      transparent: true,
      opacity: 0.52,
      sizeAttenuation: true
    });


  const particles =
    new THREE.Points(
      particleGeometry,
      particleMaterial
    );

  scene.add(particles);


  /* =========================================================
     CYAN PARTICLES
     ========================================================= */

  const blueCount =
    isMobile ? 20 : 45;

  const blueGeometry =
    new THREE.BufferGeometry();

  const bluePositions =
    new Float32Array(
      blueCount * 3
    );


  for (
    let i = 0;
    i < blueCount;
    i++
  ) {

    const radius =
      3 +
      Math.random() * 3.2;

    const angle =
      Math.random() *
      Math.PI *
      2;


    bluePositions[i * 3] =
      Math.cos(angle) * radius;

    bluePositions[i * 3 + 1] =
      (
        Math.random() - 0.5
      ) * 5;

    bluePositions[i * 3 + 2] =
      Math.sin(angle) * radius;
  }


  blueGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(
      bluePositions,
      3
    )
  );


  const blueMaterial =
    new THREE.PointsMaterial({
      color: 0x4fd1ff,
      size: 0.038,
      transparent: true,
      opacity: 0.48,
      sizeAttenuation: true
    });


  const blueParticles =
    new THREE.Points(
      blueGeometry,
      blueMaterial
    );

  scene.add(blueParticles);


  /* =========================================================
     ANIMATION
     ========================================================= */

  const clock =
    new THREE.Clock();


  function animate() {

    requestAnimationFrame(
      animate
    );

    const time =
      clock.getElapsedTime();


    /* Very slow movement */

    particles.rotation.y += 0.00035;
    particles.rotation.x += 0.00006;

    blueParticles.rotation.y -= 0.00025;
    blueParticles.rotation.x += 0.00004;


    /* Gentle floating */

    particles.position.y =
      Math.sin(
        time * 0.25
      ) * 0.035;

    blueParticles.position.y =
      Math.cos(
        time * 0.22
      ) * 0.04;


    renderer.render(
      scene,
      camera
    );
  }


  animate();
}
/* =========================================================
   CONTACT MOVING PARTICLES
   ========================================================= */

function initContactParticles() {

  const canvas = document.getElementById("contactParticles");

  if (!canvas || typeof THREE === "undefined") {
    return;
  }

  const section = canvas.parentElement;

  if (!section) {
    return;
  }

  const isMobile = window.innerWidth < 900;

  /* ---------------- SCENE ---------------- */

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    45,
    1,
    0.1,
    100
  );

  camera.position.set(0, 0, 7);


  /* ---------------- RENDERER ---------------- */

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance"
  });

  renderer.setPixelRatio(
    Math.min(
      window.devicePixelRatio,
      isMobile ? 1.5 : 2
    )
  );


  /* ---------------- RESIZE ---------------- */

  function resize() {

    const width = section.clientWidth;
    const height = section.clientHeight;

    if (width <= 0 || height <= 0) {
      return;
    }

    renderer.setSize(width, height, false);

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  resize();

  window.addEventListener("resize", resize);


  /* =========================================================
     PURPLE GRANULES
     ========================================================= */

  const particleCount = isMobile ? 55 : 130;

  const geometry = new THREE.BufferGeometry();

  const positions = new Float32Array(
    particleCount * 3
  );


  for (let i = 0; i < particleCount; i++) {

    const radius =
      3 +
      Math.random() * 3;

    const angle =
      Math.random() *
      Math.PI *
      2;

    positions[i * 3] =
      Math.cos(angle) * radius;

    positions[i * 3 + 1] =
      (Math.random() - 0.5) * 5;

    positions[i * 3 + 2] =
      Math.sin(angle) * radius;
  }


  geometry.setAttribute(
    "position",
    new THREE.BufferAttribute(
      positions,
      3
    )
  );


  const material =
    new THREE.PointsMaterial({
      color: 0x9d8bff,
      size: 0.032,
      transparent: true,
      opacity: 0.50,
      sizeAttenuation: true
    });


  const particles =
    new THREE.Points(
      geometry,
      material
    );

  scene.add(particles);


  /* =========================================================
     CYAN GRANULES
     ========================================================= */

  const cyanCount =
    isMobile ? 15 : 35;

  const cyanGeometry =
    new THREE.BufferGeometry();

  const cyanPositions =
    new Float32Array(
      cyanCount * 3
    );


  for (let i = 0; i < cyanCount; i++) {

    const radius =
      3 +
      Math.random() * 3;

    const angle =
      Math.random() *
      Math.PI *
      2;

    cyanPositions[i * 3] =
      Math.cos(angle) * radius;

    cyanPositions[i * 3 + 1] =
      (Math.random() - 0.5) * 5;

    cyanPositions[i * 3 + 2] =
      Math.sin(angle) * radius;
  }


  cyanGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(
      cyanPositions,
      3
    )
  );


  const cyanMaterial =
    new THREE.PointsMaterial({
      color: 0x4fd1ff,
      size: 0.035,
      transparent: true,
      opacity: 0.42,
      sizeAttenuation: true
    });


  const cyanParticles =
    new THREE.Points(
      cyanGeometry,
      cyanMaterial
    );

  scene.add(cyanParticles);


  /* =========================================================
     ANIMATION
     ========================================================= */

  const clock =
    new THREE.Clock();


  function animate() {

    requestAnimationFrame(animate);

    const time =
      clock.getElapsedTime();


    /* Very slow movement */

    particles.rotation.y += 0.0003;
    particles.rotation.x += 0.00005;

    cyanParticles.rotation.y -= 0.00022;
    cyanParticles.rotation.x += 0.00004;


    /* Gentle floating */

    particles.position.y =
      Math.sin(time * 0.24) * 0.035;

    cyanParticles.position.y =
      Math.cos(time * 0.20) * 0.04;


    renderer.render(
      scene,
      camera
    );
  }


  animate();
}
document.addEventListener(
  "DOMContentLoaded",
  () => {

    initHeroScene();

    initAboutParticles();

    initEducationParticles();

    initSkillsParticles();

    initProjectsParticles();

    initContactParticles();

    initProjectScenes();

  }
);

})();