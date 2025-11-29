import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: 'ee6acb08e18b4059b561638d6628aa40'
                    }
                    br0: {
                        table: 'sys_script'
                        id: 'c66aa6dfa2d4410db5fba512392c2e8e'
                    }
                    cs0: {
                        table: 'sys_script_client'
                        id: '1512decab2c44eb49b54fe2b70da549f'
                    }
                    'lodash.snakecase@4.1.1/index.js': {
                        table: 'sys_module'
                        id: 'ad91d49dacab4461b21410fc2aae7e6f'
                        deleted: true
                    }
                    'lodash.snakecase@4.1.1/package.json': {
                        table: 'sys_module'
                        id: '9da720da48bd4376b7d21cb9c4f177a8'
                        deleted: true
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'd631059bc9254992ae1bea2d2b2a05eb'
                    }
                    src_server_script_ts: {
                        table: 'sys_module'
                        id: '34bcd68771914742a68ceeb0fb8efac0'
                    }
                }
            }
        }
    }
}
