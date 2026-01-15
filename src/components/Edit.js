import React, { useEffect, useState } from "react";
import { Button, Form } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import array from "./array";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Edit() {
    const [codigo, setCodigo] = useState("");
    const [nombre, setNombre] = useState("");
    const [unidad, setUnidad] = useState("");
    const [gramos, setGramos] = useState("");
    const [precio, setPrecio] = useState("");
    const [id, setid] = useState("");

    let history = useNavigate();

    let index = array
        .map(function (e) {
            return e.id;
        })
        .indexOf(id);

    const handelSubmit = (e) => {

        e.preventDefault();
        if (codigo === "" || nombre === "" || unidad === "" || gramos === "" || precio === "") {
            alert("invalid input");
            return;
        }

        let a = array[index];

        a.Codigo = codigo;
        a.Nombre = nombre;
        a.Unidad = unidad;
        a.Gramos = gramos;
        a.Precio = precio;

        history("/");
    };

    useEffect(() => {
        setCodigo(localStorage.getItem("Codigo"));
        setNombre(localStorage.getItem("Nombre"));
        setUnidad(localStorage.getItem("Unidad"));
        setGramos(localStorage.getItem("Gramos"));
        setPrecio(localStorage.getItem("Precio"));
        setid(localStorage.getItem("id"));
    }, []);

    return (
        <div>
            <Form
                className="d-grid gap-2"
                style={{ margin: "5rem" }}
            >

                <Form.Group
                    className="mb-3"
                    controlId="formBasicEmail"
                >
                    <Form.Control
                        value={codigo}
                        onChange={(e) =>
                            setCodigo(e.target.value)
                        }
                        type="text"
                        placeholder="Enter Codigo"
                    />
                </Form.Group>
                <Form.Group
                    className="mb-3"
                    controlId="formBasicEmail"
                >
                    <Form.Control
                        value={nombre}
                        onChange={(e) =>
                            setNombre(e.target.value)
                        }
                        type="text"
                        placeholder="Nombre"
                    />
                </Form.Group>
                <Form.Group
                    className="mb-3"
                    controlId="formBasicPassword"
                >
                    <Form.Control
                        value={unidad}
                        onChange={(e) =>
                            setUnidad(e.target.value)
                        }
                        type="text"
                        placeholder="Unidad"
                    />
                </Form.Group>
                <Form.Group
                    className="mb-3"
                    controlId="formBasicPassword"
                >
                    <Form.Control
                        value={gramos}
                        onChange={(e) =>
                            setGramos(e.target.value)
                        }
                        type="number"
                        placeholder="Gramos"
                    />
                </Form.Group>
                                <Form.Group
                    className="mb-3"
                    controlId="formBasicPassword"
                >
                    <Form.Control
                        value={precio}
                        onChange={(e) =>
                            setPrecio(e.target.value)
                        }
                        type="number"
                        placeholder="Precio"
                    />
                </Form.Group>

                <Button
                    onClick={(e) => handelSubmit(e)}
                    variant="primary"
                    type="submit"
                    size="lg"
                >
                    Update
                </Button>

                <Link className="d-grid gap-2" to="/">
                    <Button variant="warning" size="lg">
                        Home
                    </Button>
                </Link>
            </Form>
        </div>
    );
}

export default Edit;