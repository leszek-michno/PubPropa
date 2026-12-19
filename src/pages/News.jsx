import { NewsListEng, NewsPlList } from '../assets/data/NewsPlList'
import Seo from "../components/Seo";
import useLang from "../utils/useLang";

const newsLists = { pl: NewsPlList, en: NewsListEng };

const News = () => {
  const { lang, t } = useLang();

  return (
    <>
      <Seo lang={lang} page="news" />
      <header>
        <h1>{t.news.title}</h1>
      </header>
      <div className='flex flex-wrap upto-800:flex-col'>
        {newsLists[lang].map((item) => (
          <div key={item.id} className='bg-propa-panel propa-border px-8 pt-0 pb-8 w-[48%] mt-6 mb-12 upto-800:w-[94%]'>
            <h2 className='text-propa-grey text-big text-center font-[300] p-8'>{item.title}</h2>
            <div className='w-full flex justify-around upto-800:flex-col upto-800:gap-4'>
            <div className='w-[45%] upto-800:w-full'>
            <img className='w-full m-0' src={item.img} loading='lazy' alt={item.title}/>
            </div>
           <div className='w-[45%] text-small [&_li]:ml-4 upto-800:w-[90%]'>   
            {item.content}
            </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default News
