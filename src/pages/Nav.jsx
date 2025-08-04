import { Navbar, Nav } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';

function NavBar() {
  return (
    
    <Navbar bg="light" expand="lg">
        <div className="container">
            <Navbar.Brand>Cafeteria</Navbar.Brand>
            <Nav className="ms-auto">
                <Nav.Link as={NavLink} to="/" end>Inicio</Nav.Link>
                <Nav.Link as={NavLink} to="/login">Login</Nav.Link>
                <Nav.Link as={NavLink} to="/cargarProductos">Cargar</Nav.Link>
                <Nav.Link as={NavLink} to="/verProductos">Ver</Nav.Link>
                <Nav.Link as={NavLink} to="/editarProductos">Editar</Nav.Link>
            </Nav>
        </div>
      
    </Navbar>
  );
}

export default NavBar;
