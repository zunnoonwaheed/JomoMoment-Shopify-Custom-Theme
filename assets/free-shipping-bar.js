class FreeShippingBar extends HTMLElement {
  constructor() {
    super();
    this.threshold = parseInt(this.dataset.value);
    this.progressBar = this.querySelector('.progress');
    this.progressText = this.querySelector('.progress-text');
    this.updateProgressBar();

    // Update the progress bar when the cart is updated
    document.body.addEventListener('cart:updated', this.updateProgressBar.bind(this));
  }

  updateProgressBar() {
    fetch('/cart.js')
      .then(response => response.json())
      .then(cart => {
        const cartTotal = cart.total_price / 100;
        const percentage = (cartTotal / this.threshold) * 100;
        const remaining = this.threshold - cartTotal;

        // Update the progress bar and text
        this.progressBar.style.width = `${percentage}%`;
        if (cartTotal >= this.threshold) {
          this.progressText.textContent = 'You have free shipping!';
        } else {
          this.progressText.textContent = `You are $${remaining.toFixed(2)} away from FREE Shipping`;
        }

        // Add the "success" class if the threshold is reached
        if (percentage >= 100) {
          this.classList.add('success');
        } else {
          this.classList.remove('success');
        }
      });
  }
  
  updateProgressBarFromQuantityInput(newTotal) {
    const newPercentage = (newTotal / this.threshold) * 100;
    this.progressBar.style.width = `${newPercentage}%`;

    if (newTotal >= this.threshold) {
      this.progressText.textContent = 'You have free shipping!';
    } else {
      const remaining = this.threshold - newTotal;
      this.progressText.textContent = `$${remaining.toFixed(2)} left for free shipping`;
    }
    if (newPercentage >= 100) {
      this.classList.add('success');
    } else {
      this.classList.remove('success');
    }
  }
}

if (!customElements.get('free-shipping-bar')) {
  customElements.define('free-shipping-bar', FreeShippingBar);
}