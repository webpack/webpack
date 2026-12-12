## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] num[13,16] ;[16,17] const[18,23] name[24,28] =[29,30] name[31,35] *[36,37] num[38,40] ;[40,41] export[42,48] default[49,56] name[57,61] +/-[62,63] num[64,66] ;[66,67] end=68
```

## parses: tree

```
Program[0,68] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="const"
    declarations: VariableDeclarator[6,16]
      id: Identifier[6,10] name="n185"
      init: Literal[13,16] value=185 raw="185"
  body[1]: VariableDeclaration[18,41] kind="const"
    declarations: VariableDeclarator[24,40]
      id: Identifier[24,28] name="m185"
      init: BinaryExpression[31,40] operator="*"
        left: Identifier[31,35] name="n185"
        right: Literal[38,40] value=10 raw="10"
  body[2]: ExportDefaultDeclaration[42,67]
    declaration: BinaryExpression[57,66] operator="+"
      left: Identifier[57,61] name="m185"
      right: Literal[64,66] value=11 raw="11"
```

## prints {"mode":"beautify"}: code

```
const n185 = 185;
const m185 = n185 * 10;
export default m185 + 11;
```

## prints {"mode":"minify"}: code

```
const n185=185;const m185=n185*10;export default m185+11;
```

## prints {"mode":"copy"}: code

```
const n185 = 185;
const m185 = n185 * 10;
export default m185 + 11;

```
