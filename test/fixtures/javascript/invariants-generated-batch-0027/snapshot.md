## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] num[12,14] ;[14,15] const[16,21] name[22,25] =[26,27] name[28,31] *[32,33] num[34,35] ;[35,36] export[37,43] default[44,51] name[52,55] +/-[56,57] num[58,60] ;[60,61] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="n27"
      init: Literal[12,14] value=27 raw="27"
  body[1]: VariableDeclaration[16,36] kind="const"
    declarations: VariableDeclarator[22,35]
      id: Identifier[22,25] name="m27"
      init: BinaryExpression[28,35] operator="*"
        left: Identifier[28,31] name="n27"
        right: Literal[34,35] value=6 raw="6"
  body[2]: ExportDefaultDeclaration[37,61]
    declaration: BinaryExpression[52,60] operator="+"
      left: Identifier[52,55] name="m27"
      right: Literal[58,60] value=27 raw="27"
```

## prints {"mode":"beautify"}: code

```
const n27 = 27;
const m27 = n27 * 6;
export default m27 + 27;
```

## prints {"mode":"minify"}: code

```
const n27=27;const m27=n27*6;export default m27+27;
```

## prints {"mode":"copy"}: code

```
const n27 = 27;
const m27 = n27 * 6;
export default m27 + 27;

```
