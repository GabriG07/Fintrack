import axios from 'axios'

// Instância configurada com URL base do backend
const api = axios.create({baseURL: 'http://localhost:8080/api'})

//Request Interceptor
// Executa antes de toda requisição -> injeta o token automaticamente
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('accessToken')
    if(token) config.headers.Authorization = `Bearer ${token}`
    return config
})

//Response Interceptor
//Executa ao receber toda resposta
api.interceptors.response.use (
    (res) => res, //Sucesso, retorna normalmente
    async (error) => {
        const original = error.config

        // Se recebeu 401 (token expirado) e ainda não tentou renovar
        if(error.response?.status == 401 &&!original._retry){
            original._retry = true

            const refreshToken = localStorage.getItem('refreshToken')
            if(refreshToken){
                try{
                    // Chama o endpoint de refresh diretamente (sem o interceptor)
                    const {data} = await axios.post(
                        'http://localhost:8080/api/auth/refresh',
                        {refreshToken}
                    )
                    //atualiza o access token no localStorage
                    localStorage.setItem('accessToken', data.accessToken)

                    // Injeta o novo token na requisição original e repete
                    original.headers.Authorization = `Bearer ${data.accessToken}`

                    return api(original)
                }
                catch {
                    // Refresh também falhou: sessão expirada, vai para login
                    localStorage.clear()
                    window.location.href = '/login'
                }
            }
        }
        return Promise.reject(error)
    }
)

export default api