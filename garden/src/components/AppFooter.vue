<template>
  <footer class="contact">
    <div class="container">
      <h2 class="section-title contact__title">Contact</h2>
      <div class="contact__grid">
        <div class="contact__card">
          <div class="contact__label">Phone</div>
          <div class="contact__value">+7 (499) 350-66-04</div>
        </div>
        <div class="contact__card">
          <div class="contact__label">Socials</div>
          <div class="contact__socials">
            <a href="#" class="contact__social"><img src="/img/inst.png" alt="Instagram" /></a>
            <a href="#" class="contact__social"><img src="/img/whatsapp.svg" alt="WhatsApp" /></a>
          </div>
        </div>
        <div class="contact__card contact__card--address">
          <div class="contact__label">Address</div>
          <div class="contact__value">Dubinskaya Ulitsa, 96, Moscow,<br />Russia, 115093</div>
        </div>
        <div class="contact__card">
          <div class="contact__label">Working Hours</div>
          <div class="contact__value">24 hours a day</div>
        </div>
      </div>
      <div class="contact__map">
        <img src="/img/map.png" alt="Map" />
      </div>
    </div>
  </footer>
</template>

<style scoped>
.contact {
  padding-top: 92px;
  padding-bottom: 80px;
  background: #ffffff;
}
.contact__title {
  margin-bottom: 45px;
}
.contact__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 33px 33px;
}
.contact__card {
  background: #f1f3f4;
  border-radius: 8px;
  padding: 33px 34px;
  min-height: 148px;
}
.contact__card--address {
  min-height: 148px;
}
.contact__label {
  font-size: 18px;
  font-weight: 400;
  color: #9aa0a6;
  margin-bottom: 12px;
}
.contact__value {
  font-size: 32px;
  font-weight: 500;
  line-height: 1.25;
}
.contact__socials {
  display: flex;
  gap: 16px;
  margin-top: 4px;
  align-items: center;
}
.contact__social img {
  width: 32px;
  height: 32px;
  display: block;
}
.contact__map {
  margin-top: 66px;
  height: 381px;
  border-radius: 8px;
  overflow: hidden;
}
.contact__map img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
</style>
