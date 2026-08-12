import * as yup from 'yup'

export const schema = yup.object({
  name: yup
    .string()
    .min(2, 'O nome deve ter no mínimo 2 caracteres')
    .required('Nome é obrigatório'),
  email: yup.string().email('E-mail inválido').required('E-mail é obrigatório'),
  password: yup
    .string()
    .min(8, 'A senha deve ter no mínimo 8 caracteres')
    .required('A senha é obrigatória'),
})
