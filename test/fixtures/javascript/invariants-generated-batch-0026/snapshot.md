## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] num[12,14] ;[14,15] const[16,21] name[22,25] =[26,27] name[28,31] *[32,33] num[34,35] ;[35,36] export[37,43] default[44,51] name[52,55] +/-[56,57] num[58,60] ;[60,61] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="n26"
      init: Literal[12,14] value=26 raw="26"
  body[1]: VariableDeclaration[16,36] kind="const"
    declarations: VariableDeclarator[22,35]
      id: Identifier[22,25] name="m26"
      init: BinaryExpression[28,35] operator="*"
        left: Identifier[28,31] name="n26"
        right: Literal[34,35] value=5 raw="5"
  body[2]: ExportDefaultDeclaration[37,61]
    declaration: BinaryExpression[52,60] operator="+"
      left: Identifier[52,55] name="m26"
      right: Literal[58,60] value=26 raw="26"
```

## prints {"mode":"beautify"}: code

```
const n26 = 26;
const m26 = n26 * 5;
export default m26 + 26;
```

## prints {"mode":"minify"}: code

```
const n26=26;const m26=n26*5;export default m26+26;
```

## prints {"mode":"copy"}: code

```
const n26 = 26;
const m26 = n26 * 5;
export default m26 + 26;

```
