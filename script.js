const API_URL = "https://us-central1-sports-booking-dashboard.cloudfunctions.net/dashboard";

fetch(API_URL)
  .then(res => res.json())
  .then(data => {
    document.getElementById("activeMembers").innerText = data.activeMembers;
    document.getElementById("totalBookings").innerText = data.totalBookings;
    document.getElementById("confirmedBookings").innerText = data.confirmedBookings;
    document.getElementById("cancelledBookings").innerText = data.cancelledBookings;
    document.getElementById("totalRevenue").innerText = data.totalRevenue;
    document.getElementById("trialConversionRate").innerText = data.trialConversionRate;
  })
  .catch(err => {
    console.error("Error loading dashboard", err);
  });
