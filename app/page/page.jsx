"use client"
import React from 'react';
import { Layout, Menu } from 'antd';
import {
  HomeOutlined,
  InfoCircleOutlined,
  PhoneOutlined,
} from '@ant-design/icons';

const { Header, Sider, Content, Footer } = Layout;

const IndexPage = () => {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ color: '#fff', fontSize: '1.5rem' }}>
        Sunaryo Dashboard
      </Header>

      <Layout>
        <Sider breakpoint="lg" collapsedWidth="0">
          <Menu theme="dark" mode="inline" defaultSelectedKeys={['1']}>
            <Menu.Item key="1" icon={<HomeOutlined />}>
              Home
            </Menu.Item>
            <Menu.Item key="2" icon={<InfoCircleOutlined />}>
              About
            </Menu.Item>
            <Menu.Item key="3" icon={<PhoneOutlined />}>
              Contact
            </Menu.Item>
          </Menu>
        </Sider>

        <Layout style={{ padding: '24px' }}>
          <Content style={{ background: '#fff', padding: 24, minHeight: 360 }}>
            hello to my website 
          </Content>
          <Footer style={{ textAlign: 'center' }}>
            ©2025 Sunaryo · Crafted with clarity and care
          </Footer>
        </Layout>
      </Layout>
    </Layout>
  );
};

export default IndexPage;
