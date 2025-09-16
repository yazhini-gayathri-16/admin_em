const PARTICIPATION_FORMS_KEY = 'participationForms';
const EVALUATION_FORMS_KEY = 'evaluationForms';

export const getParticipationForms = (projectId) => {
    try {
        const forms = localStorage.getItem(`${PARTICIPATION_FORMS_KEY}_${projectId}`);
        return forms ? JSON.parse(forms) : [];
    } catch (error) {
        console.error('Error getting participation forms:', error);
        return [];
    }
};

export const saveParticipationForms = (projectId, forms) => {
    try {
        localStorage.setItem(`${PARTICIPATION_FORMS_KEY}_${projectId}`, JSON.stringify(forms));
        return true;
    } catch (error) {
        console.error('Error saving participation forms:', error);
        return false;
    }
};

export const addParticipationForm = (projectId, form) => {
    try {
        const forms = getParticipationForms(projectId);
        const newForm = {
            ...form,
            id: form.id || Date.now().toString(),
            createdAt: form.createdAt || new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        forms.push(newForm);
        saveParticipationForms(projectId, forms);
        return newForm;
    } catch (error) {
        console.error('Error adding participation form:', error);
        return null;
    }
};

export const updateParticipationForm = (projectId, formId, updates) => {
    try {
        const forms = getParticipationForms(projectId);
        const formIndex = forms.findIndex(form => form.id === formId);

        if (formIndex === -1) {
            console.error('Form not found:', formId);
            return false;
        }

        forms[formIndex] = {
            ...forms[formIndex],
            ...updates,
            updatedAt: new Date().toISOString()
        };

        saveParticipationForms(projectId, forms);
        return forms[formIndex];
    } catch (error) {
        console.error('Error updating participation form:', error);
        return false;
    }
};

export const deleteParticipationForm = (projectId, formId) => {
    try {
        const forms = getParticipationForms(projectId);
        const filteredForms = forms.filter(form => form.id !== formId);
        saveParticipationForms(projectId, filteredForms);
        return true;
    } catch (error) {
        console.error('Error deleting participation form:', error);
        return false;
    }
};

export const getEvaluationForms = (projectId) => {
    try {
        const forms = localStorage.getItem(`${EVALUATION_FORMS_KEY}_${projectId}`);
        return forms ? JSON.parse(forms) : [];
    } catch (error) {
        console.error('Error getting evaluation forms:', error);
        return [];
    }
};

export const saveEvaluationForms = (projectId, forms) => {
    try {
        localStorage.setItem(`${EVALUATION_FORMS_KEY}_${projectId}`, JSON.stringify(forms));
        return true;
    } catch (error) {
        console.error('Error saving evaluation forms:', error);
        return false;
    }
};

export const addEvaluationForm = (projectId, form) => {
    try {
        const forms = getEvaluationForms(projectId);
        const newForm = {
            ...form,
            id: form.id || Date.now().toString(),
            createdAt: form.createdAt || new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        forms.push(newForm);
        saveEvaluationForms(projectId, forms);
        return newForm;
    } catch (error) {
        console.error('Error adding evaluation form:', error);
        return null;
    }
};

export const updateEvaluationForm = (projectId, formId, updates) => {
    try {
        const forms = getEvaluationForms(projectId);
        const formIndex = forms.findIndex(form => form.id === formId);

        if (formIndex === -1) {
            console.error('Form not found:', formId);
            return false;
        }

        forms[formIndex] = {
            ...forms[formIndex],
            ...updates,
            updatedAt: new Date().toISOString()
        };

        saveEvaluationForms(projectId, forms);
        return forms[formIndex];
    } catch (error) {
        console.error('Error updating evaluation form:', error);
        return false;
    }
};

export const deleteEvaluationForm = (projectId, formId) => {
    try {
        const forms = getEvaluationForms(projectId);
        const filteredForms = forms.filter(form => form.id !== formId);
        saveEvaluationForms(projectId, filteredForms);
        return true;
    } catch (error) {
        console.error('Error deleting evaluation form:', error);
        return false;
    }
};