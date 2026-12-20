## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] num[13,16] ;[16,17] const[18,23] name[24,28] =[29,30] name[31,35] *[36,37] num[38,39] ;[39,40] export[41,47] default[48,55] name[56,60] +/-[61,62] num[63,64] ;[64,65] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="const"
    declarations: VariableDeclarator[6,16]
      id: Identifier[6,10] name="n210"
      init: Literal[13,16] value=210 raw="210"
  body[1]: VariableDeclaration[18,40] kind="const"
    declarations: VariableDeclarator[24,39]
      id: Identifier[24,28] name="m210"
      init: BinaryExpression[31,39] operator="*"
        left: Identifier[31,35] name="n210"
        right: Literal[38,39] value=2 raw="2"
  body[2]: ExportDefaultDeclaration[41,65]
    declaration: BinaryExpression[56,64] operator="+"
      left: Identifier[56,60] name="m210"
      right: Literal[63,64] value=7 raw="7"
```

## prints {"mode":"beautify"}: code

```
const n210 = 210;
const m210 = n210 * 2;
export default m210 + 7;
```

## prints {"mode":"minify"}: code

```
const n210=210;const m210=n210*2;export default m210+7;
```

## prints {"mode":"copy"}: code

```
const n210 = 210;
const m210 = n210 * 2;
export default m210 + 7;

```
