## tokenizes: tokens

```
const[0,5] name[6,8] =[9,10] num[11,12] ;[12,13] const[14,19] name[20,22] =[23,24] name[25,27] *[28,29] num[30,31] ;[31,32] export[33,39] default[40,47] name[48,50] +/-[51,52] num[53,54] ;[54,55] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="const"
    declarations: VariableDeclarator[6,12]
      id: Identifier[6,8] name="n4"
      init: Literal[11,12] value=4 raw="4"
  body[1]: VariableDeclaration[14,32] kind="const"
    declarations: VariableDeclarator[20,31]
      id: Identifier[20,22] name="m4"
      init: BinaryExpression[25,31] operator="*"
        left: Identifier[25,27] name="n4"
        right: Literal[30,31] value=5 raw="5"
  body[2]: ExportDefaultDeclaration[33,55]
    declaration: BinaryExpression[48,54] operator="+"
      left: Identifier[48,50] name="m4"
      right: Literal[53,54] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
const n4 = 4;
const m4 = n4 * 5;
export default m4 + 4;
```

## prints {"mode":"minify"}: code

```
const n4=4;const m4=n4*5;export default m4+4;
```

## prints {"mode":"copy"}: code

```
const n4 = 4;
const m4 = n4 * 5;
export default m4 + 4;

```
