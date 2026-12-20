## tokenizes: tokens

```
const[0,5] name[6,8] =[9,10] num[11,12] ;[12,13] const[14,19] name[20,22] =[23,24] name[25,27] *[28,29] num[30,31] ;[31,32] export[33,39] default[40,47] name[48,50] +/-[51,52] num[53,54] ;[54,55] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="const"
    declarations: VariableDeclarator[6,12]
      id: Identifier[6,8] name="n3"
      init: Literal[11,12] value=3 raw="3"
  body[1]: VariableDeclaration[14,32] kind="const"
    declarations: VariableDeclarator[20,31]
      id: Identifier[20,22] name="m3"
      init: BinaryExpression[25,31] operator="*"
        left: Identifier[25,27] name="n3"
        right: Literal[30,31] value=4 raw="4"
  body[2]: ExportDefaultDeclaration[33,55]
    declaration: BinaryExpression[48,54] operator="+"
      left: Identifier[48,50] name="m3"
      right: Literal[53,54] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
const n3 = 3;
const m3 = n3 * 4;
export default m3 + 3;
```

## prints {"mode":"minify"}: code

```
const n3=3;const m3=n3*4;export default m3+3;
```

## prints {"mode":"copy"}: code

```
const n3 = 3;
const m3 = n3 * 4;
export default m3 + 3;

```
