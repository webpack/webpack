## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] num[13,16] ;[16,17] const[18,23] name[24,28] =[29,30] name[31,35] *[36,37] num[38,39] ;[39,40] export[41,47] default[48,55] name[56,60] +/-[61,62] num[63,65] ;[65,66] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="const"
    declarations: VariableDeclarator[6,16]
      id: Identifier[6,10] name="n376"
      init: Literal[13,16] value=376 raw="376"
  body[1]: VariableDeclaration[18,40] kind="const"
    declarations: VariableDeclarator[24,39]
      id: Identifier[24,28] name="m376"
      init: BinaryExpression[31,39] operator="*"
        left: Identifier[31,35] name="n376"
        right: Literal[38,39] value=3 raw="3"
  body[2]: ExportDefaultDeclaration[41,66]
    declaration: BinaryExpression[56,65] operator="+"
      left: Identifier[56,60] name="m376"
      right: Literal[63,65] value=28 raw="28"
```

## prints {"mode":"beautify"}: code

```
const n376 = 376;
const m376 = n376 * 3;
export default m376 + 28;
```

## prints {"mode":"minify"}: code

```
const n376=376;const m376=n376*3;export default m376+28;
```

## prints {"mode":"copy"}: code

```
const n376 = 376;
const m376 = n376 * 3;
export default m376 + 28;

```
