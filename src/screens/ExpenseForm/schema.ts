import * as yup from 'yup'

export const schema = yup.object({
  title: yup
    .string()
    .min(2, 'O título deve ter no mínimo 2 caracteres')
    .required('Título é obrigatório'),
  amount: yup
    .number()
    .typeError('Informe um valor válido')
    .min(0.01, 'O valor deve ser maior que zero')
    .required('Valor é obrigatório'),
})
