import React, { useEffect, useState, useTransition } from 'react'
import { Panel } from 'primereact/panel'
import { InputText } from 'primereact/inputtext'
import { Button } from 'primereact/button'
import { PrimeIcons } from 'primereact/api'
import { handleInput } from '../utils/InputHelper'
import { GETSearchCity } from '../api/APICity'
import { Card } from 'primereact/card'
import { Skeleton } from 'primereact/skeleton'
import { useHistory } from 'react-router-dom/cjs/react-router-dom.min';

function Restaurant({ apiUrl, apiKey }) {

    const [Data, setData] = useState({
        city: "",
    });
    const [results, setResults] = useState([])
    const [loading, setLoading] = useState(false)
    const history = useHistory();

    useEffect(() => {
        return () => {
            setLoading(false)
        }
    }, [])

    const SearchCity = (e) => {
        e.preventDefault();
        setLoading(true)
        const city = Data.city;
        GETSearchCity(
            city,
            setResults,
            apiUrl,
            apiKey,
            setLoading,
            history
        )
    }

    return (
        <div className='container'>
            <div className="row d-flex justify-content-center mt-5">
                <div className="col-lg-12 ">
                    <Panel header="Yelp API">
                        <form onSubmit={SearchCity} id='form' autoComplete='
                        off'>
                            <div className="row">
                                <div className="col-lg-12">
                                    <label htmlFor="" className="form-label">
                                        Search City
                                    </label>
                                    <InputText name='city' required keyfilter={'alpha'} onChange={handleInput(Data, setData)} className='w-100 p-inputtext-sm' />
                                </div>
                                <div className="mt-2">
                                    <Button loading={loading} className='p-button p-button-sm' label='Search' icon={PrimeIcons.SEARCH} iconPos='left' />
                                </div>
                            </div>
                        </form>
                    </Panel>
                    <div className="mt-2">
                        <Panel header="Restaurant">
                            <div className="row">
                                {
                                    loading ?
                                        <React.Fragment>
                                            <Skeleton className="mb-2"></Skeleton>
                                            <Skeleton width="10rem" className="mb-2"></Skeleton>
                                            <Skeleton width="5rem" className="mb-2"></Skeleton>
                                            <Skeleton height="2rem" className="mb-2"></Skeleton>
                                            <Skeleton width="10rem" height="4rem"></Skeleton>
                                        </React.Fragment>
                                        :
                                        results?.map((data, idx) => {
                                            return (
                                                <div className="col-lg-3 mb-2" key={idx}>
                                                    <Card  title={data.name}>
                                                        <small><b>Address</b></small>
                                                        <div className="">
                                                            {
                                                                data.location.display_address.map((adr, id) => {
                                                                    return (
                                                                        <div key={id}>
                                                                            <small>{adr}</small>
                                                                        </div>
                                                                    )
                                                                })
                                                            }
                                                        </div>
                                                         {/* <small><b>Coordinates</b></small> */}
                                                        <div className="">
                                                            <small><b>Lat: </b>{data.coordinates.latitude}</small> <br />
                                                            <small><b>Long: </b> {data.coordinates.longitude}</small>
                                                       
                                                        </div>
                                                        <div className="d-flex  justify-content-between">
                                                            <small><b>Rating</b></small>
                                                            <small>{data.rating}</small>
                                                        </div>
                                                     
                                                    </Card>
                                                </div>
                                            )
                                        })
                                }

                            </div>
                        </Panel>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Restaurant