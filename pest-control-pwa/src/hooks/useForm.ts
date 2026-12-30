import { useState, ChangeEvent } from 'react';

type InputChangeEvent = ChangeEvent<HTMLInputElement | HTMLTextAreaElement>;

// The state can be any object with string keys
type FormState = { [key: string]: any };

export const useForm = <T extends FormState>(initialState: T) => {
    const [values, setValues] = useState<T>(initialState);

    const reset = () => setValues(initialState);

    const handleInputChange = (e: InputChangeEvent) => {
        const { name, value } = e.target;
        setValues(prev => ({ ...prev, [name]: value }));
    };

    // Return the state, the handler, the reset function, and the setter
    return { values, setValues, handleInputChange, reset };
};