export default function SPhot() {
    return (
        <div className="container">

            {/* TITLE */}
            <div className="row my-4">
                <div className="col-12 text-center">
                    <h3 className="fw-bold">SẢN PHẨM HOT</h3>
                </div>
            </div>

            {/* PRODUCTS */}
            <div className="row">

                <div className="col-md-3">
                    <div className="card p-3 h-100">
                        <img
                            alt="Card image"
                            className="card-img-top"
                            src="./img/10.jpg"
                        />
                        <div className="card-body text-center">
                            <h5 className="card-title">Mô hình</h5>
                            <p className="card-text text-danger fw-bold">450.000đ</p>
                            <a className="btn btn-primary w-100" href="#">
                                Mua Ngay
                            </a>
                        </div>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card p-3 h-100">
                        <img
                            alt="Card image"
                            className="card-img-top"
                            src="./img/7.jpg"
                        />
                        <div className="card-body text-center">
                            <h5 className="card-title">Gundame</h5>
                            <p className="card-text text-danger fw-bold">550.000đ</p>
                            <a className="btn btn-primary w-100" href="#">
                                Mua Ngay
                            </a>
                        </div>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card p-3 h-100">
                        <img
                            alt="Card image"
                            className="card-img-top"
                            src="./img/8.jpg"
                        />
                        <div className="card-body text-center">
                            <h5 className="card-title">Doremon</h5>
                            <p className="card-text text-danger fw-bold">800.000đ</p>
                            <a className="btn btn-primary w-100" href="#">
                                Mua Ngay
                            </a>
                        </div>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card p-3 h-100">
                        <img
                            alt="Card image"
                            className="card-img-top"
                            src="./img/11.jpg"
                        />
                        <div className="card-body text-center">
                            <h5 className="card-title">Mô hình</h5>
                            <p className="card-text text-danger fw-bold">350.000đ</p>
                            <a className="btn btn-primary w-100" href="#">
                                Mua Ngay
                            </a>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}