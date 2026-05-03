const SUBMIT_URL = 'https://script.google.com/macros/s/AKfycby9iuFErln838prgUW0YuFRr9J2ISCi5vM88_hbW0rMZkdUNZkOCuXGl--hd3nH4-kj/exec';

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('empowerment-form');
    const submitBtn = document.getElementById('submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const loader = submitBtn.querySelector('.loader');
    const statusMsgs = document.querySelectorAll('.submit-status-msg');

    // Category count logic
    const categoryCheckboxes = document.querySelectorAll('input[name="categories"]');
    const categoryCountDisplay = document.getElementById('category-count');
    const othersCheckbox = document.getElementById('category-others');
    const otherCategoryContainer = document.getElementById('other-category-container');
    const otherCategoryInput = document.getElementById('other-category');

    function updateCategoryCount() {
        const count = document.querySelectorAll('input[name="categories"]:checked').length;
        categoryCountDisplay.textContent = `${count} SELECTED`;
        
        // Toggle 'Others' input visibility
        if (othersCheckbox.checked) {
            otherCategoryContainer.classList.remove('hidden');
            otherCategoryInput.required = true;
        } else {
            otherCategoryContainer.classList.add('hidden');
            otherCategoryInput.required = false;
            otherCategoryInput.value = ''; // clear when hidden
        }
    }

    categoryCheckboxes.forEach(cb => {
        cb.addEventListener('change', updateCategoryCount);
    });

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Gather form data
        const formData = new FormData(form);

        // Nigerian phone number validation
        const phone = formData.get('phone').trim();
        const nigerianPhonePattern = /^(\+234|234|0)[789]\d{9}$/;
        if (!nigerianPhonePattern.test(phone)) {
            showStatus('Please enter a valid Nigerian phone number.', 'error');
            return;
        }

        // Process categories
        let selectedCategories = formData.getAll('categories');
        const otherVal = otherCategoryInput.value.trim();
        
        if (selectedCategories.includes('Others') && otherVal) {
            // Replace "Others" with the user's custom category
            selectedCategories = selectedCategories.filter(cat => cat !== 'Others');
            selectedCategories.push(otherVal);
        }

        const data = {
            name: formData.get('name'),
            phone: phone,
            occupation: formData.get('occupation'),
            skills: formData.get('skills'),
            location: formData.get('location'),
            description: formData.get('description'),
            categories: selectedCategories.join(', ')
        };

        // Validate categories (ensure at least one is selected)
        if (!data.categories) {
            showStatus('Something went wrong. Please check your internet and try again.', 'error');
            return;
        }

        // Show loading state
        setLoading(true);

        try {
            const urlEncodedData = new URLSearchParams(data).toString();
            const response = await fetch(SUBMIT_URL, {
                method: 'POST',
                mode: 'no-cors', // Essential for preventing CORS errors with Google Apps Script
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: urlEncodedData
            });

            // With 'no-cors', the response is opaque and response.ok is false,
            // but the POST request still completes successfully.
            showStatus('Registration successful! Thank you for applying.', 'success');
            form.reset();
            updateCategoryCount(); // Reset the category count to 0
        } catch (error) {
            console.error('Error submitting form:', error);
            showStatus('Something went wrong. Please check your internet and try again.', 'error');
        } finally {
            setLoading(false);
        }
    });

    function setLoading(isLoading) {
        if (isLoading) {
            submitBtn.disabled = true;
            btnText.classList.add('hidden');
            loader.classList.remove('hidden');
            statusMsgs.forEach(msg => msg.classList.add('hidden'));
        } else {
            submitBtn.disabled = false;
            btnText.classList.remove('hidden');
            loader.classList.add('hidden');
        }
    }

    function showStatus(message, type) {
        statusMsgs.forEach(msg => {
            msg.textContent = message;
            msg.className = `card status-card submit-status-msg ${type}`;
            msg.classList.remove('hidden');
        });
    }
});
