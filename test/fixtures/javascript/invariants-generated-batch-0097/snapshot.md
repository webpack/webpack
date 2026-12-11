## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] num[12,14] ;[14,15] const[16,21] name[22,25] =[26,27] name[28,31] *[32,33] num[34,36] ;[36,37] export[38,44] default[45,52] name[53,56] +/-[57,58] num[59,61] ;[61,62] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="n97"
      init: Literal[12,14] value=97 raw="97"
  body[1]: VariableDeclaration[16,37] kind="const"
    declarations: VariableDeclarator[22,36]
      id: Identifier[22,25] name="m97"
      init: BinaryExpression[28,36] operator="*"
        left: Identifier[28,31] name="n97"
        right: Literal[34,36] value=10 raw="10"
  body[2]: ExportDefaultDeclaration[38,62]
    declaration: BinaryExpression[53,61] operator="+"
      left: Identifier[53,56] name="m97"
      right: Literal[59,61] value=10 raw="10"
```

## prints {"mode":"beautify"}: code

```
const n97 = 97;
const m97 = n97 * 10;
export default m97 + 10;
```

## prints {"mode":"minify"}: code

```
const n97=97;const m97=n97*10;export default m97+10;
```

## prints {"mode":"copy"}: code

```
const n97 = 97;
const m97 = n97 * 10;
export default m97 + 10;

```
