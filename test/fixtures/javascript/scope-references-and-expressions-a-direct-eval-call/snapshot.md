## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] num[10,11] ;[11,12] function[13,21] name[22,23] ([23,24] )[24,25] {[26,27] name[28,32] ([32,33] string[33,36|34,35]="a" )[36,37] ;[37,38] return[39,45] name[46,47] ;[47,48] }[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="const"
    declarations: VariableDeclarator[6,11]
      id: Identifier[6,7] name="a"
      init: Literal[10,11] value=1 raw="1"
  body[1]: FunctionDeclaration[13,50]
    id: Identifier[22,23] name="f"
    body: BlockStatement[26,50]
      body[0]: ExpressionStatement[28,38]
        expression: CallExpression[28,37]
          callee: Identifier[28,32] name="eval"
          arguments: Literal[33,36] value="a" raw="'a'"
      body[1]: ReturnStatement[39,48]
        argument: Identifier[46,47] name="a"
```

## prints {"mode":"beautify"}: code

```
const a = 1;
function f() {
  eval("a");
  return a;
}
```

## prints {"mode":"minify"}: code

```
const a=1;function f(){eval("a");return a}
```

## prints {"mode":"copy"}: code

```
const a = 1; function f() { eval('a'); return a; }
```
