## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] num[10,11] ;[11,12] function[13,21] name[22,23] ([23,24] name[24,25] )[25,26] {[27,28] return[30,36] name[37,38] +/-[39,40] name[41,42] ;[42,43] }[44,45] export[46,52] default[53,60] name[61,62] ;[62,63] end=64
```

## parses: tree

```
Program[0,64] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="const"
    declarations: VariableDeclarator[6,11]
      id: Identifier[6,7] name="a"
      init: Literal[10,11] value=1 raw="1"
  body[1]: FunctionDeclaration[13,45]
    id: Identifier[22,23] name="f"
    params: Identifier[24,25] name="b"
    body: BlockStatement[27,45]
      body: ReturnStatement[30,43]
        argument: BinaryExpression[37,42] operator="+"
          left: Identifier[37,38] name="a"
          right: Identifier[41,42] name="b"
  body[2]: ExportDefaultDeclaration[46,63]
    declaration: Identifier[61,62] name="f"
```

## prints {"mode":"beautify"}: code

```
const a = 1;
function f(b) {
  return a + b;
}
export default f;
```

## prints {"mode":"minify"}: code

```
const a=1;function f(b){return a+b}export default f;
```

## prints {"mode":"copy"}: code

```
const a = 1;
function f(b) {
	return a + b;
}
export default f;

```
