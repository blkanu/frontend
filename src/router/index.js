import Vue from 'vue'
import VueRouter from 'vue-router'
import jwt from 'jsonwebtoken'

Vue.use(VueRouter)

const router = new VueRouter({
    mode: 'history', base: process.env.BASE_URL, scrollBehavior() {
        return {
            x: 0, y: 0
        }
    }, routes: [{
        path: '/', name: 'home', component: () => import('@/views/Home.vue'),
        meta: {
            pageTitle: 'Ana Sayfa',
            breadcrumb: [
                {
                    text: 'Ana Sayfa',
                    active: true,
                },
            ],
            roles: []
        },
    }, {
        path: '/second-page', name: 'second-page', component: () => import('@/views/SecondPage.vue'),
        meta: {
            pageTitle: 'Second Page',
            roles: []
        },
    },{
        path: '/login', name: 'login', component: () => import('@/views/Login.vue'),
        meta: {
            layout: 'full'
        },
    }, {
        path: '/error-404', name: 'error-404', component: () => import('@/views/error/Error404.vue'),
        meta: {
            layout: 'full'
        },
    }, {
        path: '*', redirect: 'error-404',
    },],
})

router.beforeEach((to, from, next) => {
    const store = router.app.$options.store
    const token = store.getters['subu/getToken']
    if (!token && to.name !== 'login') {
        // Login kontrolü
        next({name: 'login'})

        // Loginsiz giriş için
        // next()
    } else {
        jwt.verify(token, Vue.prototype.JWT_TOKEN_SECRET, function (err, decoded) {
            if (decoded) {

                //ENUMLAR
                store.dispatch('subu/changeEnumUserRole')
                //

                if (to.meta.roles && to.meta.roles.length > 0) { // Check if roles are defined and not empty
                    if (store.getters['subu/getCanHaveRole'](to.meta.roles)) {
                        next()
                    } else {
                        next({name: 'home'})
                    }
                } else { // If no roles are defined for the route, allow access
                    next()
                }
            }
            if (err) {
                localStorage.setItem('JwtError', JSON.stringify(err))
                localStorage.removeItem('userToken')
                localStorage.removeItem('userData')
                if (to.name !== 'login') {
                    next({name: 'login'})
                } else {
                    next()
                }
            }
        })
    }
})

// ? For splash screen
// Remove afterEach hook if you are not using splash screen
router.afterEach(() => {
    // Remove initial loading
    const appLoading = document.getElementById('loading-bg')
    if (appLoading) {
        appLoading.style.display = 'none'
    }
})

export default router
