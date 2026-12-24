## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] return[17,23] name[24,25] ;[25,26] }[27,28] name[29,30] ([30,31] name[31,32] ([32,33] num[33,34] )[34,35] )[35,36] ;[36,37] if[38,40] ([41,42] name[42,43] &&[44,46] num[47,48] )[48,49] name[50,51] ([51,52] )[52,53] ;[53,54] name[55,58] name[59,60] =[61,62] num[63,64] ;[64,65] name[66,67] ++/--[67,69] ;[69,70] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body[0]: FunctionDeclaration[0,28]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[14,28]
      body: ReturnStatement[17,26]
        argument: Identifier[24,25] name="a"
  body[1]: ExpressionStatement[29,37]
    expression: CallExpression[29,36]
      callee: Identifier[29,30] name="g"
      arguments: CallExpression[31,35]
        callee: Identifier[31,32] name="f"
        arguments: Literal[33,34] value=1 raw="1"
  body[2]: IfStatement[38,54]
    test: LogicalExpression[42,48] operator="&&"
      left: Identifier[42,43] name="a"
      right: Literal[47,48] value=0 raw="0"
    consequent: ExpressionStatement[50,54]
      expression: CallExpression[50,53]
        callee: Identifier[50,51] name="b"
  body[3]: VariableDeclaration[55,65] kind="let"
    declarations: VariableDeclarator[59,64]
      id: Identifier[59,60] name="i"
      init: Literal[63,64] value=2 raw="2"
  body[4]: ExpressionStatement[66,70]
    expression: UpdateExpression[66,69] operator="++"
      argument: Identifier[66,67] name="i"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  return a;
}
g(f(1));
if (a && 0) b();
let i = 2;
i++;
```

## prints {"mode":"minify"}: code

```
function f(a){return a}g(f(1));if(a&&0)b();let i=2;i++;
```

## prints {"mode":"copy"}: code

```
function f(a) {
	return a;
}
g(f(1));
if (a && 0) b();
let i = 2;
i++;

```
