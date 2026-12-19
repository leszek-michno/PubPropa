import Swal from 'sweetalert2';
import useLang from '../utils/useLang';

// Klasy Tailwind (dawny ContactForm.scss). Breakpoint 1000px = wersja mobilna.
const box = 'flex flex-col items-center mt-5 text-[18px]';
const focus = 'focus:border-2 focus:border-solid focus:border-[burlywood] focus:outline-none';
const inputClass =
    `w-[350px] h-[50px] bg-transparent rounded-[6px] text-[16px] text-white my-2 mx-[5px] px-[15px] py-0 ${focus} upto-1000:w-full upto-1000:h-[50px]`;
const textareaClass =
    `h-[200px] w-[350px] resize-none bg-transparent border border-solid border-[gray] rounded-[6px] text-[16px] my-2 mx-0 p-[15px] ${focus} upto-1000:w-[130%] upto-1000:h-[200px]`;
const buttonClass =
    'w-[350px] p-[10px] mt-[10px] mb-2 bg-[burlywood] border-none rounded-lg cursor-pointer text-[18px] text-black font-[400] upto-1000:w-[90%] upto-1000:mx-0 upto-1000:my-[10px]';

const ContactForm = () => {
    const { t } = useLang();

    const onSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
    
        formData.append("access_key", "1c94ca8e-6fdf-48d0-ab90-dd14ed32ce90");
    
        const object = Object.fromEntries(formData);
        const json = JSON.stringify(object);
    
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: json
        }).then((res) => res.json());
    
        if (res.success) {
            Swal.fire({
                title: t.form.successTitle,
                text: t.form.successText,
                icon: "success"
            }).then(() => {
                e.target.reset();
            });
        }
    };

    return (
        <section className="flex justify-center items-center upto-1000:block">
          <form
            onSubmit={onSubmit}
            className="flex flex-col items-center w-[460px] h-[640px] bg-propa-panel propa-border p-5 text-[burlywood] font-[300] upto-1000:w-full upto-1000:h-auto upto-1000:p-0"
          >
            <h2 className="text-big text-propa-orange font-[350]">{t.form.title}</h2>
            <div className={box}>
              <label>{t.form.name}</label>
              <input className={inputClass} type="text" placeholder={t.form.namePlaceholder} name='name' required/>
            </div>
            <div className={box}>
              <label>{t.form.email}</label>
              <input className={inputClass} type="email" placeholder={t.form.emailPlaceholder} name='email' required/>
            </div>
            <div className={box}>
              <label>{t.form.message}</label>
              <textarea className={textareaClass} type="text" name="message" placeholder={t.form.messagePlaceholder} required/>
            </div>
            <button className={buttonClass} type='submit'>{t.form.submit}</button>
          </form>
        </section>
    );
};

export default ContactForm;
