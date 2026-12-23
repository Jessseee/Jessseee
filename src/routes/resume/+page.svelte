<script>
  import Experience from '#lib/components/Experience.svelte';
  import Divider from '#lib/components/Divider.svelte';
</script>

<svelte:head>
  <title>Résumé | Jesse Visser</title>
</svelte:head>

<div id="about" class="mx-auto max-w-[650px] text-center">
  <h2 class="mt-0">About Me</h2>
  <p>
    I’m Jesse Visser, a software engineer and creative technologist based in Enschede. At Ecomoni, I
    build tools that help ecologists monitor biodiversity. I also love tinkering with new ways for
    people to interact with technology, from searching archives by asking questions to designing
    sounds for robots.
  </p>
  <a href="https://www.linkedin.com/in/jesse-visser/">Connect with me on LinkedIn</a>
</div>

<Divider text="Experience" />
<div id="experiences" class="grid w-full grid-cols-12 gap-[1em] items-start justify-items-center">
  <Experience
    class="col-span-12 md:col-span-6"
    logo="/media/images/logos/ecomoni.svg"
    title="Software Engineer"
    company="Ecomoni"
    link="https://ecomoni.nl"
    duration="Sep 2022 – Present"
    description="I develop software for Nestmoni, a connected nest box camera, and the cloud infrastructure behind it. The system uses computer vision to identify the prey birds bring to their young."
    tags={['Python', 'AWS', 'AI']} />
  <Experience
    class="col-span-12 md:col-span-6"
    logo="/media/images/logos/nationaal_archief.png"
    title="AI Engineer (Intern)"
    company="Nationaal Archief"
    link="https://nationaalarchief.nl"
    duration="Sep 2024 – Jan 2025"
    description="I trained a model to identify paragraphs and marginal notes in handwritten documents. I also helped build Qanun, a chatbot that uses retrieval-augmented generation to answer questions across multiple archives." />
  <Experience
    class="col-span-12 md:col-span-6"
    logo="/media/images/logos/aithenutrigene.svg"
    title="AI Engineer (Intern)"
    company="AItheNutrigene"
    link="http://aithenutrigene.com/"
    duration="Sep 2021 – Jun 2022"
    description="I built an image search tool for cosmetics packaging during my internship in Seoul and continued working remotely for six months. My supervisor and I published our research on visual similarity search."
    tags={['AI', 'Python']} />
  <Experience
    class="col-span-12 md:col-span-6"
    logo="/media/images/logos/proto0.svg"
    title="Secretary & Officer of Educational Affairs"
    company="S.A. Proto"
    link="https://proto.utwente.nl"
    duration="Sep 2020 – Aug 2021"
    description="I served full-time on the board of the University of Twente’s study association for Creative Technology and Interaction Technology students."
    tags={['Management']} />
  <Experience
    class="col-span-12 md:col-span-6"
    logo="/media/images/logos/utwente.jpg"
    title="Teaching Assistant"
    company="University of Twente"
    link="https://www.utwente.nl"
    duration="Sep 2019 – Aug 2021"
    description="I helped Creative Technology students learn to program in Java and Python."
    tags={['Java', 'Python']} />
  <Experience
    class="col-span-12 md:col-span-6"
    logo="/media/images/logos/fledge.svg"
    title="Full-stack Developer"
    company="Fledge Solutions"
    link="https://fledge.nl"
    duration="Oct 2018 – Sep 2020"
    description="I built a web portal for Fledge’s enterprise resource planning software using CakePHP and an OData API."
    tags={['PHP', 'JavaScript', 'ERP']} />
</div>

<Divider text="Education" />
<div id="education">
  <Experience
    logo="/media/images/logos/utwente.jpg"
    title="MSc Interaction Technology"
    company="University of Twente"
    link="https://www.utwente.nl/en/itech/"
    duration="2023 – 2026"
    description="For my thesis, Interactive Sound Design Guided by Timbre Descriptors, I built an interface that lets people design robot sounds by adjusting brightness, resonance and roughness. Thesis grade: 8/10." />
  <Experience
    logo="/media/images/logos/utwente.jpg"
    title="BSc Creative Technology"
    company="University of Twente"
    link="https://www.utwente.nl/en/education/bachelor/programmes/creative-technology/"
    duration="2018 – 2023"
    description="I combined computer science, electronics and design to prototype interactive systems. For my thesis, I automated the detection of prey in nest box videos. Thesis grade: 9.2/10." />
</div>

<Divider text="Volunteering" />
<Experience
  logo="/media/images/logos/proto1.svg"
  title="Active Member"
  company="S.A. Proto"
  link="https://proto.utwente.nl"
  duration="Sep 2018 – Present"
  description="I’ve helped maintain Proto’s Laravel website, web servers and email infrastructure. I also helped organise gaming events, from board game nights to LAN parties." />

<Divider text="Skills & Abilities" />
<div id="skills" class="grid w-full grid-cols-12 gap-[1em] items-start justify-items-center">
  <div class="col-span-12 sm:col-span-4">
    <h3 class="mt-0">Technical Skills</h3>
    <ul class="mb-0 pl-5 [&>li:not(:last-child)]:mb-3">
      <li>Rapid prototyping</li>
      <li>Full-stack development</li>
      <li>Machine learning and computer vision</li>
    </ul>
  </div>
  <div class="col-span-12 sm:col-span-4">
    <h3 class="mt-0">Soft Skills</h3>
    <ul class="mb-0 pl-5 [&>li:not(:last-child)]:mb-3">
      <li>Creative problem solving</li>
      <li>Teamwork</li>
      <li>Management</li>
    </ul>
  </div>
  <div class="col-span-12 sm:col-span-4">
    <h3 class="mt-0">Languages</h3>
    <ul class="mb-0 pl-5 [&>li:not(:last-child)]:mb-3">
      <li>Dutch – Native</li>
      <li>Frisian – Native</li>
      <li>English</li>
    </ul>
  </div>
</div>
