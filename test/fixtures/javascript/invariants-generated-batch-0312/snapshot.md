## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] num[13,16] ;[16,17] const[18,23] name[24,28] =[29,30] name[31,35] *[36,37] num[38,39] ;[39,40] export[41,47] default[48,55] name[56,60] +/-[61,62] num[63,65] ;[65,66] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="const"
    declarations: VariableDeclarator[6,16]
      id: Identifier[6,10] name="n312"
      init: Literal[13,16] value=312 raw="312"
  body[1]: VariableDeclaration[18,40] kind="const"
    declarations: VariableDeclarator[24,39]
      id: Identifier[24,28] name="m312"
      init: BinaryExpression[31,39] operator="*"
        left: Identifier[31,35] name="n312"
        right: Literal[38,39] value=5 raw="5"
  body[2]: ExportDefaultDeclaration[41,66]
    declaration: BinaryExpression[56,65] operator="+"
      left: Identifier[56,60] name="m312"
      right: Literal[63,65] value=22 raw="22"
```

## prints {"mode":"beautify"}: code

```
const n312 = 312;
const m312 = n312 * 5;
export default m312 + 22;
```

## prints {"mode":"minify"}: code

```
const n312=312;const m312=n312*5;export default m312+22;
```

## prints {"mode":"copy"}: code

```
const n312 = 312;
const m312 = n312 * 5;
export default m312 + 22;

```
