export default async function UserProfile(
    { params }: {params: Promise<{ id: any }>;}
) {
    const { id } = await params;
    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1 className="text-2xl font-bold mb-4">User Profile</h1>
            <p className="text-lg">Welcome to your profile! </p>
            <p className="text-md">User ID: {id}</p>
        </div>
    )
}