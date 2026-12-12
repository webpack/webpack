## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] num[12,14] ;[14,15] const[16,21] name[22,25] =[26,27] name[28,31] *[32,33] num[34,36] ;[36,37] export[38,44] default[45,52] name[53,56] +/-[57,58] num[59,61] ;[61,62] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="n54"
      init: Literal[12,14] value=54 raw="54"
  body[1]: VariableDeclaration[16,37] kind="const"
    declarations: VariableDeclarator[22,36]
      id: Identifier[22,25] name="m54"
      init: BinaryExpression[28,36] operator="*"
        left: Identifier[28,31] name="n54"
        right: Literal[34,36] value=11 raw="11"
  body[2]: ExportDefaultDeclaration[38,62]
    declaration: BinaryExpression[53,61] operator="+"
      left: Identifier[53,56] name="m54"
      right: Literal[59,61] value=25 raw="25"
```

## prints {"mode":"beautify"}: code

```
const n54 = 54;
const m54 = n54 * 11;
export default m54 + 25;
```

## prints {"mode":"minify"}: code

```
const n54=54;const m54=n54*11;export default m54+25;
```

## prints {"mode":"copy"}: code

```
const n54 = 54;
const m54 = n54 * 11;
export default m54 + 25;

```
