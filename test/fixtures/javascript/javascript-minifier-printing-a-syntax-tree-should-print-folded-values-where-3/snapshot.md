## tokenizes: tokens

```
export[0,6] name[7,12] function[13,21] name[22,23] ([23,24] )[24,25] {[25,26] const[27,32] name[33,34] =[35,36] name[37,42] name[43,44] ([44,45] num[45,46] )[46,47] ;[47,48] name[49,50] ([50,51] name[51,52] )[52,53] }[54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body: ExportNamedDeclaration[0,55]
    declaration: FunctionDeclaration[7,55] async
      id: Identifier[22,23] name="f"
      body: BlockStatement[25,55]
        body[0]: VariableDeclaration[27,48] kind="const"
          declarations: VariableDeclarator[33,47]
            id: Identifier[33,34] name="r"
            init: AwaitExpression[37,47]
              argument: CallExpression[43,47]
                callee: Identifier[43,44] name="g"
                arguments: Literal[45,46] value=1 raw="1"
        body[1]: ExpressionStatement[49,53]
          expression: CallExpression[49,53]
            callee: Identifier[49,50] name="h"
            arguments: Identifier[51,52] name="r"
```

## prints {"mode":"beautify"}: code

```
export async function f() {
  const r = await g(1);
  h(r);
}
```

## prints {"mode":"minify"}: code

```
export async function f(){const r=await g(1);h(r)}
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
export async function f(){let n=await g(1);h(n)}
```

## prints {"mode":"copy"}: code

```
export async function f(){ const r = await g(1); h(r) }
```
