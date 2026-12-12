## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] num[13,16] ;[16,17] const[18,23] name[24,28] =[29,30] name[31,35] *[36,37] num[38,40] ;[40,41] export[42,48] default[49,56] name[57,61] +/-[62,63] num[64,66] ;[66,67] end=68
```

## parses: tree

```
Program[0,68] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="const"
    declarations: VariableDeclarator[6,16]
      id: Identifier[6,10] name="n394"
      init: Literal[13,16] value=394 raw="394"
  body[1]: VariableDeclaration[18,41] kind="const"
    declarations: VariableDeclarator[24,40]
      id: Identifier[24,28] name="m394"
      init: BinaryExpression[31,40] operator="*"
        left: Identifier[31,35] name="n394"
        right: Literal[38,40] value=10 raw="10"
  body[2]: ExportDefaultDeclaration[42,67]
    declaration: BinaryExpression[57,66] operator="+"
      left: Identifier[57,61] name="m394"
      right: Literal[64,66] value=17 raw="17"
```

## prints {"mode":"beautify"}: code

```
const n394 = 394;
const m394 = n394 * 10;
export default m394 + 17;
```

## prints {"mode":"minify"}: code

```
const n394=394;const m394=n394*10;export default m394+17;
```

## prints {"mode":"copy"}: code

```
const n394 = 394;
const m394 = n394 * 10;
export default m394 + 17;

```
