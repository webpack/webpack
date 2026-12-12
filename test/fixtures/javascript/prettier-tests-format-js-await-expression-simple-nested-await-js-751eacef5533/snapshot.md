## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] const[23,28] name[29,30] =[31,32] name[33,38] ([39,40] name[40,45] name[46,53] ([53,54] )[54,55] )[55,56] .[56,57] name[57,61] ([61,62] )[62,63] ;[63,64] const[67,72] name[73,74] =[75,76] name[77,82] name[83,85] .[85,86] name[86,95] ([95,96] name[96,100] ,[100,101] name[102,107] ([108,109] name[109,114] name[115,122] ([122,123] )[123,124] )[124,125] .[125,126] name[126,130] ([130,131] )[131,132] )[132,133] ;[133,134] }[135,136] end=137
```

## parses: tree

```
Program[0,137] sourceType="module"
  body: FunctionDeclaration[0,136] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,136]
      body[0]: VariableDeclaration[23,64] kind="const"
        declarations: VariableDeclarator[29,63]
          id: Identifier[29,30] name="a"
          init: AwaitExpression[33,63]
            argument: CallExpression[39,63]
              callee: MemberExpression[39,61]
                object: AwaitExpression[40,55]
                  argument: CallExpression[46,55]
                    callee: Identifier[46,53] name="request"
                property: Identifier[57,61] name="json"
      body[1]: VariableDeclaration[67,134] kind="const"
        declarations: VariableDeclarator[73,133]
          id: Identifier[73,74] name="b"
          init: AwaitExpression[77,133]
            argument: CallExpression[83,133]
              callee: MemberExpression[83,95]
                object: Identifier[83,85] name="fs"
                property: Identifier[86,95] name="writeFile"
              arguments[0]: Identifier[96,100] name="file"
              arguments[1]: AwaitExpression[102,132]
                argument: CallExpression[108,132]
                  callee: MemberExpression[108,130]
                    object: AwaitExpression[109,124]
                      argument: CallExpression[115,124]
                        callee: Identifier[115,122] name="request"
                    property: Identifier[126,130] name="text"
```

## prints {"mode":"beautify"}: code

```
async function f() {
  const a = await (await request()).json();
  const b = await fs.writeFile(file, await (await request()).text());
}
```

## prints {"mode":"minify"}: code

```
async function f(){const a=await(await request()).json();const b=await fs.writeFile(file,await(await request()).text())}
```

## prints {"mode":"copy"}: code

```
async function f() {
  const a = await (await request()).json();
  const b = await fs.writeFile(file, await (await request()).text());
}

```
