import {DNA} from 'react-loader-spinner'
import '../css/spinner.css'

const Spinner = ()=>{
    return(
        <div className='spinner-container'>
            <DNA
                visible={true}
                height="80"
                width="80"
                ariaLabel="dna-loading"
                wrapperStyle={{}}
                wrapperClass="dna-wrapper"
            />
        </div>
    )
}

export default Spinner;