## tokenizes: tokens

```
const[0,5] name[6,8] =[9,10] num[11,12] ;[12,13] const[14,19] name[20,22] =[23,24] name[25,27] *[28,29] num[30,32] ;[32,33] export[34,40] default[41,48] name[49,51] +/-[52,53] num[54,55] ;[55,56] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="const"
    declarations: VariableDeclarator[6,12]
      id: Identifier[6,8] name="n9"
      init: Literal[11,12] value=9 raw="9"
  body[1]: VariableDeclaration[14,33] kind="const"
    declarations: VariableDeclarator[20,32]
      id: Identifier[20,22] name="m9"
      init: BinaryExpression[25,32] operator="*"
        left: Identifier[25,27] name="n9"
        right: Literal[30,32] value=10 raw="10"
  body[2]: ExportDefaultDeclaration[34,56]
    declaration: BinaryExpression[49,55] operator="+"
      left: Identifier[49,51] name="m9"
      right: Literal[54,55] value=9 raw="9"
```

## prints {"mode":"beautify"}: code

```
const n9 = 9;
const m9 = n9 * 10;
export default m9 + 9;
```

## prints {"mode":"minify"}: code

```
const n9=9;const m9=n9*10;export default m9+9;
```

## prints {"mode":"copy"}: code

```
const n9 = 9;
const m9 = n9 * 10;
export default m9 + 9;

```
