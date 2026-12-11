## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] {[7,8] name[9,10] ([10,11] )[11,12] ;[12,13] }[14,15] var[16,19] name[20,21] =[22,23] num[24,25] ;[25,26] function[27,35] name[36,37] ([37,38] )[38,39] {[40,41] return[42,48] name[49,50] ;[50,51] }[52,53] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body[0]: IfStatement[0,15]
    test: Identifier[4,5] name="a"
    consequent: BlockStatement[7,15]
      body: ExpressionStatement[9,13]
        expression: CallExpression[9,12]
          callee: Identifier[9,10] name="b"
  body[1]: VariableDeclaration[16,26] kind="var"
    declarations: VariableDeclarator[20,25]
      id: Identifier[20,21] name="x"
      init: Literal[24,25] value=1 raw="1"
  body[2]: FunctionDeclaration[27,53]
    id: Identifier[36,37] name="f"
    body: BlockStatement[40,53]
      body: ReturnStatement[42,51]
        argument: Identifier[49,50] name="x"
```

## prints {"mode":"beautify"}: code

```
if (a) {
  b();
}
var x = 1;
function f() {
  return x;
}
```

## prints {"mode":"minify"}: code

```
if(a){b()}var x=1;function f(){return x}
```

## prints {"mode":"copy"}: code

```
if (a) { b(); } var x = 1; function f() { return x; }
```
