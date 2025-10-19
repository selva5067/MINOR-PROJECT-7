import React, { Component } from 'react'

export default class Newsitems extends Component {
  render() {
    let {title,author,date,description,img,url,source}=this.props
    return (
      <div className="container md-4">
        <div className="card">
            <img src={img} alt="img" className='card-mg-top'/>
            <div className="card-body">
                <span className='badge rounded-pill bg-danger text-light' style={{
                    display:'flex',
                    justifyContent:"flex-end",
                    position:"absolute",
                    right:"0px",
                    top:"0px"


                }}> {source}</span>
<h5 className='card-title text-success'>{title.split("",50)}...</h5>
<p className='card-text'>
  {description ? description.slice(0, 200) : "no"}
</p>
<p>
    By:{author ? author: "anonymous"} <br />
    link : {url}
</p>
<hr />
<p>
    Published at :{date}
</p>
<a href="" className='btn btn-danger'>Read More</a>



            </div>
        </div>
      </div>
    )
  }
}
