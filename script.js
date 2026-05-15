const registerForm = document.getElementById('register-form');

if(registerForm){
    registerForm.addEventListener('submit', async (e) => {
        
        e.preventDefault();

        const name = document.getElementById('name').value;

        const email = document.getElementById('email').value;

        const password = document.getElementById('password').value;

        console.log(name, email, password);


        const response= await fetch(
            'http://localhost:5000/auth/register',
            {
                method:'POST',

                headers:{
                    'Content-Type':'application/json'
                },
                body:JSON.stringify({
                    name,email,password
                })
            }
        );

        const data = await response.json();

        if (response.ok) {

            localStorage.setItem('token', data.token);

            window.location.href =
                'http://127.0.0.1:5500/dashboard.html';

        }
        else {

            alert(data.msg);

        }

        

    })

};



const form=document.getElementById('login-form');

if(form){
    form.addEventListener('submit',async (e)=>{
        e.preventDefault();

        const email=document.getElementById('email').value;
        const password=document.getElementById('password').value;
        console.log(email,password);

        const response = await fetch(
            'http://localhost:5000/auth/login',
            {
                method: 'POST',

                headers: {
                    'Content-Type': 'application/json'
                },

                body: JSON.stringify({
                    email,
                    password
                })
            }
        );

        const data = await response.json();

        if (response.ok) {

            localStorage.setItem('token', data.token);

            window.location.href =
                'http://127.0.0.1:5500/dashboard.html';

        }
        else {

            alert(data.msg);

        }

        
    })

}

const urlForm = document.getElementById('url-form');

if (urlForm) {

    urlForm.addEventListener('submit', async (e) => {

        e.preventDefault();

        const url = document.getElementById('url').value;

        const token = localStorage.getItem('token');
        
        if(!token){
            return alert('Please login/signup first');
        }
        console.log(token);
        const response = await fetch(
            'http://localhost:5000/shorten',
            {
                method: 'POST',

                headers: {
                    'Content-Type': 'application/json',

                    Authorization: `Bearer ${token}`
                },

                body: JSON.stringify({
                    url
                })
            }
        );

        const data = await response.json();

        console.log(data);

        if(!response.ok){
            alert(data.msg);
            return ;
        }

        document.getElementById('result').innerHTML = `
    
        <div class="url-card">

            <h3>Short URL Created Successfully</h3>

            <p>
                <strong>Original URL:</strong>
                ${data.url}
            </p>

            <p>
                <strong>Short URL:</strong>

                <a
                    href="http://localhost:5000/shorten/${data.shortCode}"
                    target="_blank"
                >
                    http://localhost:5000/shorten/${data.shortCode}
                </a>
            </p>

            <p>
                <strong>Access Count:</strong>
                ${data.accessCount}
            </p>

            <p>
                <strong>Last Accessed:</strong>
                ${data.lastAccessedAt || 'Never Accessed'}
            </p>

            <p>
                This URL will remain active for 7 days
                from the last access.
            </p>

        </div>
    `;

    const copyBtn = document.getElementById('copy-btn');

    copyBtn.addEventListener('click', () => {

        navigator.clipboard.writeText(
            `http://localhost:5000/${data.shortCode}`
        );

        alert('Copied to clipboard');

    });

    });

}