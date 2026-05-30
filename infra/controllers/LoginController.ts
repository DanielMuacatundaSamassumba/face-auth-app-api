import { db } from "../datasource/datasource";

function euclideanDistance(a: string, b: string) {
    const arrA = Object.values(JSON.parse(a)) as number[];
    const arrB = Object.values(JSON.parse(b)) as number[];

    if (arrA.length !== arrB.length) {
        throw new Error("Descriptors com tamanhos diferentes");
    }

    return Math.sqrt(
        arrA.reduce(
            (sum, val, i) => sum + Math.pow(val - arrB[i], 2),
            0
        )
    );
}

function isMatch(
    desc1: string,
    desc2: string,
    threshold = 0.6
): boolean {
    return euclideanDistance(desc1, desc2) < threshold;
}

export async function LoginController(req: any, res: any) {
    try {
        const { email, descriptor } = req.body;

        if (!email || !descriptor) {
            return res.status(400).json({
                success: false,
                message: "Email e descriptor são obrigatórios"
            });
        }

        const user = await db.users.findFirst({
            where: {
                email
            }
        });

        console.log("descriptor recebido:", descriptor);
        console.log("descriptor do usuário:", user?.descriptor);

        if (!user) {
            console.log("nao match")
        }

        if (!user?.descriptor) {
            return res.status(400).json({
                success: false,
                message: "Utilizador não possui descriptor"
            });
        }

        const match = isMatch(
            user.descriptor,
            descriptor,
            0.6
        );

        if (!match) {
            return res.status(401).json({
                success: false,
                message: "Autenticação falhou"
            });
        }
        return res.status(200).json({
            success: true,
            message: "Autenticação bem-sucedida",
            data:user
        });

    } catch (error: any) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}