## tokenizes: tokens

```
export[0,6] name[7,12] function[13,21] name[22,23] ([23,24] )[24,25] {[25,26] const[27,32] name[33,34] =[35,36] name[37,42] name[43,44] ([44,45] num[45,46] )[46,47] ;[47,48] return[49,55] name[56,57] .[57,58] name[58,59] }[60,61] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body: ExportNamedDeclaration[0,61]
    declaration: FunctionDeclaration[7,61] async
      id: Identifier[22,23] name="f"
      body: BlockStatement[25,61]
        body[0]: VariableDeclaration[27,48] kind="const"
          declarations: VariableDeclarator[33,47]
            id: Identifier[33,34] name="r"
            init: AwaitExpression[37,47]
              argument: CallExpression[43,47]
                callee: Identifier[43,44] name="g"
                arguments: Literal[45,46] value=1 raw="1"
        body[1]: ReturnStatement[49,59]
          argument: MemberExpression[56,59]
            object: Identifier[56,57] name="r"
            property: Identifier[58,59] name="x"
```

## prints {"mode":"beautify"}: code

```
export async function f() {
  const r = await g(1);
  return r.x;
}
```

## prints {"mode":"minify"}: code

```
export async function f(){const r=await g(1);return r.x}
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
export async function f(){return(await g(1)).x}
```

## prints {"mode":"copy"}: code

```
export async function f(){ const r = await g(1); return r.x }
```
