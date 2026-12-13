## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] ([10,11] )[11,12] =>[13,15] name[16,17] ;[17,18] export[19,25] default[26,33] name[34,35] ;[35,36] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,7] name="f"
      init: ArrowFunctionExpression[10,17] expression
        body: Identifier[16,17] name="o"
  body[1]: ExportDefaultDeclaration[19,36]
    declaration: Identifier[34,35] name="f"
```

## prints {"mode":"beautify"}: code

```
const f = () => o;
export default f;
```

## prints {"mode":"minify"}: code

```
const f=()=>o;export default f;
```

## prints {"mode":"copy"}: code

```
const f = () => o;
export default f;

```
