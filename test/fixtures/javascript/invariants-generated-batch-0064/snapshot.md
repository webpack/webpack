## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] num[12,14] ;[14,15] const[16,21] name[22,25] =[26,27] name[28,31] *[32,33] num[34,36] ;[36,37] export[38,44] default[45,52] name[53,56] +/-[57,58] num[59,60] ;[60,61] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="n64"
      init: Literal[12,14] value=64 raw="64"
  body[1]: VariableDeclaration[16,37] kind="const"
    declarations: VariableDeclarator[22,36]
      id: Identifier[22,25] name="m64"
      init: BinaryExpression[28,36] operator="*"
        left: Identifier[28,31] name="n64"
        right: Literal[34,36] value=10 raw="10"
  body[2]: ExportDefaultDeclaration[38,61]
    declaration: BinaryExpression[53,60] operator="+"
      left: Identifier[53,56] name="m64"
      right: Literal[59,60] value=6 raw="6"
```

## prints {"mode":"beautify"}: code

```
const n64 = 64;
const m64 = n64 * 10;
export default m64 + 6;
```

## prints {"mode":"minify"}: code

```
const n64=64;const m64=n64*10;export default m64+6;
```

## prints {"mode":"copy"}: code

```
const n64 = 64;
const m64 = n64 * 10;
export default m64 + 6;

```
