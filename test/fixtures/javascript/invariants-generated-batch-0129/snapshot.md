## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] num[13,16] ;[16,17] const[18,23] name[24,28] =[29,30] name[31,35] *[36,37] num[38,39] ;[39,40] export[41,47] default[48,55] name[56,60] +/-[61,62] num[63,65] ;[65,66] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="const"
    declarations: VariableDeclarator[6,16]
      id: Identifier[6,10] name="n129"
      init: Literal[13,16] value=129 raw="129"
  body[1]: VariableDeclaration[18,40] kind="const"
    declarations: VariableDeclarator[24,39]
      id: Identifier[24,28] name="m129"
      init: BinaryExpression[31,39] operator="*"
        left: Identifier[31,35] name="n129"
        right: Literal[38,39] value=9 raw="9"
  body[2]: ExportDefaultDeclaration[41,66]
    declaration: BinaryExpression[56,65] operator="+"
      left: Identifier[56,60] name="m129"
      right: Literal[63,65] value=13 raw="13"
```

## prints {"mode":"beautify"}: code

```
const n129 = 129;
const m129 = n129 * 9;
export default m129 + 13;
```

## prints {"mode":"minify"}: code

```
const n129=129;const m129=n129*9;export default m129+13;
```

## prints {"mode":"copy"}: code

```
const n129 = 129;
const m129 = n129 * 9;
export default m129 + 13;

```
