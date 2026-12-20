## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] num[13,16] ;[16,17] const[18,23] name[24,28] =[29,30] name[31,35] *[36,37] num[38,40] ;[40,41] export[42,48] default[49,56] name[57,61] +/-[62,63] num[64,65] ;[65,66] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="const"
    declarations: VariableDeclarator[6,16]
      id: Identifier[6,10] name="n208"
      init: Literal[13,16] value=208 raw="208"
  body[1]: VariableDeclaration[18,41] kind="const"
    declarations: VariableDeclarator[24,40]
      id: Identifier[24,28] name="m208"
      init: BinaryExpression[31,40] operator="*"
        left: Identifier[31,35] name="n208"
        right: Literal[38,40] value=11 raw="11"
  body[2]: ExportDefaultDeclaration[42,66]
    declaration: BinaryExpression[57,65] operator="+"
      left: Identifier[57,61] name="m208"
      right: Literal[64,65] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
const n208 = 208;
const m208 = n208 * 11;
export default m208 + 5;
```

## prints {"mode":"minify"}: code

```
const n208=208;const m208=n208*11;export default m208+5;
```

## prints {"mode":"copy"}: code

```
const n208 = 208;
const m208 = n208 * 11;
export default m208 + 5;

```
