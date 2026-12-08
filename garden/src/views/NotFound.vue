<template>
  <main class="container notfound">
    <div class="notfound__digits">
      <span class="notfound__digit">4</span>
      <img src="/img/cactus.png" alt="" class="notfound__cactus" />
      <span class="notfound__digit">4</span>
    </div>
    <h1 class="notfound__title">Page Not Found</h1>
    <p class="notfound__text">
      We're sorry, the page you requested could not be found.<br />
      Please go back to the homepage.
    </p>
    <router-link to="/" class="notfound__button">Go Home</router-link>
  </main>
</template>

<style scoped>
.notfound {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 82px;
  padding-bottom: 110px;
}
.notfound__digits {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  height: 270px;
}
.notfound__digit {
  font-size: 350px;
  line-height: 0.77;
  font-weight: 700;
  letter-spacing: -4px;
  color: var(--green);
}
.notfound__cactus {
  width: 300px;
  height: 270px;
  object-fit: contain;
  display: block;
}
.notfound__title {
  margin: 32px 0 0;
  font-size: 56px;
  line-height: 1.2;
  font-weight: 700;
  letter-spacing: -0.5px;
}
.notfound__text {
  margin: 16px 0 0;
  font-size: 20px;
  line-height: 1.4;
  color: #6b6b6b;
  text-align: center;
}
.notfound__button {
  margin-top: 32px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 58px;
  padding: 0 60px;
  border-radius: 4px;
  background: var(--green);
  color: #ffffff;
  font-size: 16px;
  font-weight: 500;
}
</style>

