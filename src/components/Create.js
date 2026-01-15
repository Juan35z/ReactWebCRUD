import React, { useState } from "react";
import { Button, Form } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import array from "./array";
import { v4 as uuid } from "uuid";
import { Link, useNavigate } from "react-router-dom";

function Create() {
    const [codigo, setCodigo] = useState("");
    const [nombre, setNombre] = useState("");
    const [unidad, setUnidad] = useState("");
    const [gramos, setGramos] = useState("");
    const [precio, setPrecio] = useState("");
    let history = useNavigate();
    const handelSubmit = (e) => {
        e.preventDefault(); 
        const ids = uuid();
        let uni = ids.slice(0, 8);
        let a = codigo;
        let b = nombre;
        let c = unidad;
        let d = gramos;
        let f = precio;
        if (codigo === "" || nombre === "" || unidad === "" || gramos === "" || precio === "") {
            alert("invalid input");
            return;
        }
        array.push({ id: uni, Codigo: a, Nombre: b, Unidad: c, Gramos: d, Precio: f });

        history("/");
    };

    return (
        <div>
            <Form
                className="d-grid gap-2"
                style={{ margin: "5rem" }}
            >
                <Form.Group
                    className="mb-3"
                    controlId="codigo"
                >
                    <Form.Control
                        onChange={(e) =>
                            setCodigo(e.target.value)
                        }
                        type="text"
                        placeholder="Codigo del producto"
                        required
                    />
                </Form.Group>
                <Form.Group
                    className="mb-3"
                    controlId="nombre"
                >
                    <Form.Control
                        onChange={(e) =>
                            setNombre(e.target.value)
                        }
                        type="text"
                        placeholder="Nombre del producto"
                        required
                    />
                </Form.Group>
                <Form.Group
                    className="mb-3"
                    controlId="unidad"
                >
                    <Form.Control
                        onChange={(e) =>
                            setUnidad(e.target.value)
                        }
                        type="text"
                        placeholder="Unidad del producto"
                        required
                    />
                </Form.Group>
                <Form.Group
                    className="mb-3"
                    controlId="gramos"
                >
                    <Form.Control
                        onChange={(e) =>
                            setGramos(e.target.value)
                        }
                        type="text"
                        placeholder="Gramos del producto"
                        required
                    />
                </Form.Group>
                <Form.Group
                    className="mb-3"
                    controlId="precio"
                >
                    <Form.Control
                        onChange={(e) =>
                            setPrecio(e.target.value)
                        }
                        type="text"
                        placeholder="Precio del producto"
                        required
                    />
                </Form.Group>
                <Button
                    onClick={(e) => handelSubmit(e)}
                    variant="primary"
                    type="submit"
                >
                    Submit
                </Button>
                <Link className="d-grid gap-2" to="/">
                    <Button variant="info" size="lg">
                        Home
                    </Button>
                </Link>
            </Form>
        </div>
    );
}

export default Create;