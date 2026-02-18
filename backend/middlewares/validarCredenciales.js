export const validarCredenciales = (req, res, next) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            error: "El email y el password son datos obligatorios"
        });
    }

    next();
};