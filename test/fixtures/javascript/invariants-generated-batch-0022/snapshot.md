## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] num[12,14] ;[14,15] const[16,21] name[22,25] =[26,27] name[28,31] *[32,33] num[34,35] ;[35,36] export[37,43] default[44,51] name[52,55] +/-[56,57] num[58,60] ;[60,61] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="n22"
      init: Literal[12,14] value=22 raw="22"
  body[1]: VariableDeclaration[16,36] kind="const"
    declarations: VariableDeclarator[22,35]
      id: Identifier[22,25] name="m22"
      init: BinaryExpression[28,35] operator="*"
        left: Identifier[28,31] name="n22"
        right: Literal[34,35] value=1 raw="1"
  body[2]: ExportDefaultDeclaration[37,61]
    declaration: BinaryExpression[52,60] operator="+"
      left: Identifier[52,55] name="m22"
      right: Literal[58,60] value=22 raw="22"
```

## prints {"mode":"beautify"}: code

```
const n22 = 22;
const m22 = n22 * 1;
export default m22 + 22;
```

## prints {"mode":"minify"}: code

```
const n22=22;const m22=n22*1;export default m22+22;
```

## prints {"mode":"copy"}: code

```
const n22 = 22;
const m22 = n22 * 1;
export default m22 + 22;

```
