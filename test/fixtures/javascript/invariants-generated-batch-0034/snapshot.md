## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] num[12,14] ;[14,15] const[16,21] name[22,25] =[26,27] name[28,31] *[32,33] num[34,35] ;[35,36] export[37,43] default[44,51] name[52,55] +/-[56,57] num[58,59] ;[59,60] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="n34"
      init: Literal[12,14] value=34 raw="34"
  body[1]: VariableDeclaration[16,36] kind="const"
    declarations: VariableDeclarator[22,35]
      id: Identifier[22,25] name="m34"
      init: BinaryExpression[28,35] operator="*"
        left: Identifier[28,31] name="n34"
        right: Literal[34,35] value=2 raw="2"
  body[2]: ExportDefaultDeclaration[37,60]
    declaration: BinaryExpression[52,59] operator="+"
      left: Identifier[52,55] name="m34"
      right: Literal[58,59] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
const n34 = 34;
const m34 = n34 * 2;
export default m34 + 5;
```

## prints {"mode":"minify"}: code

```
const n34=34;const m34=n34*2;export default m34+5;
```

## prints {"mode":"copy"}: code

```
const n34 = 34;
const m34 = n34 * 2;
export default m34 + 5;

```
