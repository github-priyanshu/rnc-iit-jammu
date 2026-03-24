var footHtml = `
<div class="lineMargin" m="20px"></div>

<div class="footer flex c w100p">

  <!-- About -->
  <div class="knowUs">
    <h2>About <b>Research & Consultancy</b></h2>
    <div class="lineMargin" m="10px"></div>

    <p>
      The Research and Consultancy wing at IIT Jammu fosters innovation,
      interdisciplinary research, and industry collaboration. With state-of-the-art
      facilities and expert faculty, the institute supports cutting-edge research
      addressing real-world challenges.
      <br><br>
      The department actively engages with government bodies, industries,
      and academic institutions to deliver impactful consultancy and
      technology-driven solutions.
    </p>
  </div>

  <!-- Bottom Section -->
  <div class="downSec flex w100p">

    <!-- Contact -->
    <div class="contact">
      <h2>Contact <span class="material-symbols-outlined">contact_support</span></h2>

      <div class="contactMain">
        <a href="tel:+911912576300" class="conItem flex">
          <span class="material-symbols-outlined">call</span>
          <span>+91 191 257 6300</span>
        </a>

        <a href="mailto:research@iitjammu.ac.in" class="conItem flex">
          <span class="material-symbols-outlined">mail</span>
          <span>research@iitjammu.ac.in</span>
        </a>

        <div class="conItem flex">
          <span class="material-symbols-outlined">location_on</span>
          <span>IIT Jammu, Jagti, NH-44, Jammu & Kashmir</span>
        </div>
      </div>
    </div>

    <!-- Quick Links -->
    <div class="follow">
      <h2>Quick Links <span class="material-symbols-outlined">link</span></h2>

      <div class="followMain">
        <a href="#" class="followItem flex">Research Areas</a>
        <a href="#" class="followItem flex">Consultancy Projects</a>
        <a href="#" class="followItem flex">Funded Projects</a>
        <a href="#" class="followItem flex">Publications</a>
        <a href="#" class="followItem flex">Labs & Facilities</a>
        <a href="#" class="followItem flex">Contact Directory</a>
      </div>
    </div>

    <!-- Social -->
    <div class="follow">
      <h2>Connect <span class="material-symbols-outlined">share</span></h2>

      <div class="followMain">
        <a target="_blank" href="https://www.facebook.com/iitjammu" class="followItem flex">
          <ion-icon name="logo-facebook"></ion-icon> Facebook
        </a>

        <a target="_blank" href="https://twitter.com/iitjammu" class="followItem flex">
          <ion-icon name="logo-twitter"></ion-icon> Twitter
        </a>

        <a target="_blank" href="https://www.linkedin.com/school/iitjammu/" class="followItem flex">
          <ion-icon name="logo-linkedin"></ion-icon> LinkedIn
        </a>

        <a target="_blank" href="https://www.instagram.com/iitjammu/" class="followItem flex">
          <ion-icon name="logo-instagram"></ion-icon> Instagram
        </a>

        <a target="_blank" href="https://www.youtube.com/@IITJammu" class="followItem flex">
          <ion-icon name="logo-youtube"></ion-icon> YouTube
        </a>
      </div>
    </div>

  </div>

  <!-- Bottom Bar -->
  <div class="footerBottom">
    <p>© ${new Date().getFullYear()} IIT Jammu | Research & Consultancy. All Rights Reserved.</p>
  </div>

</div>
`;

document.body.insertAdjacentHTML("beforeend", footHtml);