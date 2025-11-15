import prisma from '../lib/prisma.js';

export async function createUser(userData){
    return await prisma.user.create({
        data: userData,
        select: {
            id: true,
            email: true,
            name: true,
            role: true,
            createdAt: true,
            updatedAt: true
        }
    });
}

export async function findUserByEmail(email){
    return await prisma.user.findUnique({where: {email}});
}

export async function findAllUsers(){
    return await prisma.user.findMany({
        select: {
            id: true,
            email: true,
            name: true,
            role: true,
            createdAt: true,
            updatedAt: true
        },
        orderBy: {
            createdAt: 'desc'
        }
    });
}

export async function deleteUser(id){
    try{
        const deletedUser = await prisma.user.delete({
            where:{id},
        });
        return deletedUser;
    }catch(error){
        if(error.code === 'P2025') return null;
        throw error;
    }
}

export async function findUserById(id) {
    return await prisma.user.findUnique({
        where: { id }
    });
}

export async function updateUserPassword(id, passwordHash) {
    return await prisma.user.update({
        where: { id },
        data: { passwordHash },
        select: {
            id: true,
            email: true,
            name: true,
            role: true
        }
    });
}

export async function updateUser(id, userData) {
    return await prisma.user.update({
        where: { id },
        data: userData,
        select: {
            id: true,
            email: true,
            name: true,
            role: true,
            updatedAt: true
        }
    });
}