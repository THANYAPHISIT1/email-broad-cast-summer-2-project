import { validateEmail, validatePassword } from './adminValidator'

// Returns an error message, or '' when the profile form can be saved
export const validateProfileForm = ({ AEmail, APassword, confirmPassword }) => {
    const email = (AEmail || '').trim()
    if (!email || !validateEmail(email)) {
        return 'Please enter a valid email address'
    }

    if (APassword || confirmPassword) {
        const passwordValidation = validatePassword(APassword || '')
        if (passwordValidation !== true) return passwordValidation
        if (APassword !== confirmPassword) return 'The two passwords do not match.'
    }

    return ''
}
