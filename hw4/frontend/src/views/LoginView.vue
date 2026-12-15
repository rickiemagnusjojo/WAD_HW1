<template>
    <div class="loginPage-container">
        <HeaderComponent/>

        <div class="login">

            <form class="login-form" @submit.prevent="login">

                <div class="form-row">
                    <label for="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        placeholder="Email"
                        v-model="email"
                        required
                    />
                </div>

                <div class="form-row">
                    <label for="password">Password</label>
                    <input
                        type="password"
                        id="password"
                        placeholder="Password"
                        v-model="password"
                        required
                    />
                </div>

                <p v-if="errorMessage" class="login-error">{{ errorMessage }}</p>

                <div class="login-buttons">
                    <button type="submit">Login</button>
                    <span>Or</span>
                    <button
                        type="button"
                        @click="$router.push('/signup')"
                    >
                        Signup
                    </button>
                </div>

            </form>
        </div>

        <FooterComponent />
    </div>
</template>

<script>
import HeaderComponent from '@/components/HeaderComponent.vue';
import FooterComponent from '@/components/FooterComponent.vue';

export default {
    name: 'LoginView',

    components: {
        HeaderComponent, FooterComponent
    },

    data() {
        return {
            email: "",
            password: "",
            errorMessage: ""
        };
    },

    methods: {
        login() {
            fetch("http://localhost:3000/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include", // so the browser stores the jwt cookie
                body: JSON.stringify({ email: this.email, password: this.password }),
            })
            .then(async (response) => {
                const data = await response.json();
                if (!response.ok) {
                    this.errorMessage = data.error || "Login failed";
                    return;
                }
                this.errorMessage = "";
                this.$router.push({ name: 'home' });
            })
            .catch((e) => {
                console.log(e);
                this.errorMessage = "Could not reach the server";
            });
        }
    }
}
</script>

<style>
.login {
    width: 450px;
    max-width: calc(100% - 30px);
    padding: 20px;
    background-color: lightgray;
    border-radius: 15px;
    text-align: center;
    margin: 40px auto;
    box-shadow: 0px 5px 20px rgba(0, 0, 0, 0.15);
}

.login-form {
    display: flex;
    flex-direction: column;
    gap: 15px;
    width: 100%;
    margin: 0 auto;
}

.form-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 15px;
}

.form-row label {
    font-size: 14px;
}

.login-form input {
    width: 65%;
    padding: 10px;
    border: none;
    border-radius: 20px;
    text-align: center;
}

input::placeholder {
    color: #bdbdbd;
}

.login-buttons {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    gap: 10px;
}

.login-buttons button {
    color: white;
    background-color: #5faac2;
    border: none;
    border-radius: 20px;
    padding: 8px 20px;
    cursor: pointer;
}

.login-buttons button:hover {
    color: #DDDDDD;
}

.login-error {
    color: red;
    font-size: 13px;
    margin: 0;
}

.loginPage-container {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}

/* Push footer to the bottom */
.loginPage-container > *:last-child {
    margin-top: auto;
}
</style>