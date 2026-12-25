const stripe = Stripe('pk_test_51UoI4fH8Zyk7qMXEvArBH57KdABGKQ1M9Js79Fg7iROkdzOF7EybuVOtLa5VrwZfF89HJ6PkTIs3RbzvyB5A1lSa00TFUPpiXj');
const paymentButton = document.querySelector('#paymentButton');

paymentButton.addEventListener('click', () => {
	stripe.redirectToCheckout({
		sessionId: sessionId
	})
});
