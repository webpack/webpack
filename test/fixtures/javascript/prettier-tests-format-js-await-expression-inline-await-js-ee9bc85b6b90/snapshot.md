## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] const[23,28] name[29,35] =[36,37] ([38,39] name[39,44] ([44,45] name[45,47] .[47,48] name[48,54] ([54,55] string[55,58|56,57]="*" )[58,59] .[59,60] name[60,64] ([64,65] string[65,73|66,72]="admins" )[73,74] .[74,75] name[75,83] ([83,84] string[84,89|85,88]="bla" )[89,90] .[90,91] name[91,96] ([96,97] string[97,101|98,100]="id" ,[101,102] string[103,107|104,106]="in" ,[107,108] [[109,110] num[110,111] ,[111,112] num[112,113] ,[113,114] num[114,115] ,[115,116] num[116,117] ][117,118] )[118,119] )[119,120] )[120,121] .[121,122] name[122,125] ([125,126] ([126,127] {[127,128] name[128,130] ,[130,131] name[132,136] }[136,137] )[137,138] =>[138,140] ([140,141] {[141,142] name[142,144] ,[144,145] name[146,150] }[150,151] )[151,152] )[152,153] }[154,155] end=156
```

## parses: tree

```
Program[0,156] sourceType="module"
  body: FunctionDeclaration[0,155] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,155]
      body: VariableDeclaration[23,153] kind="const"
        declarations: VariableDeclarator[29,153]
          id: Identifier[29,35] name="admins"
          init: CallExpression[38,153]
            callee: MemberExpression[38,125]
              object: AwaitExpression[39,120]
                argument: CallExpression[45,119]
                  callee: MemberExpression[45,96]
                    object: CallExpression[45,90]
                      callee: MemberExpression[45,83]
                        object: CallExpression[45,74]
                          callee: MemberExpression[45,64]
                            object: CallExpression[45,59]
                              callee: MemberExpression[45,54]
                                object: Identifier[45,47] name="db"
                                property: Identifier[48,54] name="select"
                              arguments: Literal[55,58] value="*" raw="'*'"
                            property: Identifier[60,64] name="from"
                          arguments: Literal[65,73] value="admins" raw="'admins'"
                        property: Identifier[75,83] name="leftJoin"
                      arguments: Literal[84,89] value="bla" raw="'bla'"
                    property: Identifier[91,96] name="where"
                  arguments[0]: Literal[97,101] value="id" raw="'id'"
                  arguments[1]: Literal[103,107] value="in" raw="'in'"
                  arguments[2]: ArrayExpression[109,118]
                    elements[0]: Literal[110,111] value=1 raw="1"
                    elements[1]: Literal[112,113] value=2 raw="2"
                    elements[2]: Literal[114,115] value=3 raw="3"
                    elements[3]: Literal[116,117] value=4 raw="4"
              property: Identifier[122,125] name="map"
            arguments: ArrowFunctionExpression[126,152] expression
              params: ObjectPattern[127,137]
                properties[0]: Property[128,130] shorthand kind="init"
                  key: Identifier[128,130] name="id"
                  value: Identifier[128,130] name="id"
                properties[1]: Property[132,136] shorthand kind="init"
                  key: Identifier[132,136] name="name"
                  value: Identifier[132,136] name="name"
              body: ObjectExpression[141,151]
                properties[0]: Property[142,144] shorthand kind="init"
                  key: Identifier[142,144] name="id"
                  value: Identifier[142,144] name="id"
                properties[1]: Property[146,150] shorthand kind="init"
                  key: Identifier[146,150] name="name"
                  value: Identifier[146,150] name="name"
```

## prints {"mode":"beautify"}: code

```
async function f() {
  const admins =
    (
      await db.select("*").from("admins").leftJoin("bla").where(
        "id",
        "in",
        [1, 2, 3, 4]
      )
    ).map(({ id, name }) => ({ id: id, name: name }));
}
```

## prints {"mode":"minify"}: code

```
async function f(){const admins=(await db.select("*").from("admins").leftJoin("bla").where("id","in",[1,2,3,4])).map(({id,name})=>({id:id,name:name}))}
```

## prints {"mode":"copy"}: code

```
async function f() {
  const admins = (await(db.select('*').from('admins').leftJoin('bla').where('id', 'in', [1,2,3,4]))).map(({id, name})=>({id, name}))
}

```
