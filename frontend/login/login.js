     function showLogin() {
            document.getElementById("login").style.left = "4px";
            document.getElementById("register").style.right = "-520px";
            document.getElementById("loginBtn").className = "btn white-btn";
            document.getElementById("registerBtn").className = "btn";
        }

    function showRegister() {
            document.getElementById("login").style.left = "-510px";
            document.getElementById("register").style.right = "5px";
            document.getElementById("loginBtn").className = "btn";
            document.getElementById("registerBtn").className = "btn white-btn";
        }

        async function submitLogin() {
            const email = document.getElementById("login-email").value;
            const pass = document.getElementById("login-password").value;

            try {
                const res = await fetch("http://127.0.0.1:5500/auth/login", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email, pass })
                });

                const data = await res.json();

                if (res.ok) {
                    localStorage.setItem("user_id", data.user.user_id);
                    alert(data.message);

                    window.location.href = "/index/index.html#Explore";
                } else {
                    alert(data.message);
                }
            } catch {
                alert("Server not responding.");
            }
        }

        async function submitRegister() {
            const first_name = document.getElementById("first_name").value;
            const last_name = document.getElementById("last_name").value;
            const email = document.getElementById("reg-email").value;
            const phone = document.getElementById("reg-phone").value;
            const pass = document.getElementById("reg-password").value;

            try {
                const res = await fetch("http://127.0.0.1:5500/auth/signup", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ first_name, last_name, email, phone, pass })
                });

                const data = await res.json();

                if (res.ok) {
                    alert("Registration successful!");
                    showLogin();
                } else {
                    alert(data.message);
                }
            } catch {
                alert("Server not responding.");
            }
        }
