import style from './Cv.module.css';
const Cv = () => {
  const openLink = (url) => {
    window.open(url, '_blank');
  };
    return (
    <div className={style.box}>
      <h2>Resume</h2><br />
      <div className={style.ff}>
        <h4>My resume</h4>
        <button className={style.downbutton} onClick={() => openLink('https://www.dropbox.com/scl/fi/drpbtqrwhr42rnj0if39j/Surath_s_Resume.pdf?rlkey=6ztt2rskgs3jkzu12lutiudyn&st=m8w5o1n2&dl=0')}>Preview</button>
      </div><br/>
     </div>
  );
};
export default Cv;