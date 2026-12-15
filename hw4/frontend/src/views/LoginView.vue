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
            password: ""
        };
    },

    methods: {
        login() {
            // Login authentication will be implemented here.
            this.$router.push({ name: 'home' });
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