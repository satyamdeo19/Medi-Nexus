import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Table, Tag, Space, Button } from 'antd';
import { getDoctors } from '../../features/doctors/doctorSlice';
// Need Users slice ideally, but simplified for now.

const AdminDashboard = () => {
    // Admin features: View all doctors, users, creating medicines.
    // Simplifying to just a placeholder with Ant Design usage as requested.
    
    const dataSource = [
        { key: '1', name: 'Dr. Mike', role: 'Doctor', status: 'Approved' },
        { key: '2', name: 'John Doe', role: 'Patient', status: 'Active' },
    ];

    const columns = [
        { title: 'Name', dataIndex: 'name', key: 'name' },
        { title: 'Role', dataIndex: 'role', key: 'role' },
        { title: 'Status', dataIndex: 'status', key: 'status' },
        { 
            title: 'Action', 
            key: 'action',
            render: (_, record) => (
                <Space size="middle">
                    <Button type="link">Edit</Button>
                    <Button type="link" danger>Block</Button>
                </Space>
            ),
        },
    ];

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                 <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                     <h3 className="text-slate-500">Total Users</h3>
                     <p className="text-3xl font-bold">1,234</p>
                 </div>
                 <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                     <h3 className="text-slate-500">Total Orders</h3>
                     <p className="text-3xl font-bold">56</p>
                 </div>
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                     <h3 className="text-slate-500">Revenue</h3>
                     <p className="text-3xl font-bold">$12,450</p>
                 </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h2 className="text-xl font-bold mb-4">User Management</h2>
                <Table dataSource={dataSource} columns={columns} />
            </div>
        </div>
    );
};

export default AdminDashboard;
