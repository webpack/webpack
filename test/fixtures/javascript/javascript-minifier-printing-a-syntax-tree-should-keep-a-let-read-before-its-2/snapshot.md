## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[14,17] name[18,23] =[24,25] num[26,27] ;[27,28] name[29,30] ([30,31] ([31,32] )[32,33] =>[34,36] name[37,42] )[42,43] ;[43,44] return[45,51] name[52,57] }[58,59] name[60,62] ([62,63] name[63,64] ([64,65] )[65,66] )[66,67] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body[0]: FunctionDeclaration[0,59]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,59]
      body[0]: VariableDeclaration[14,28] kind="let"
        declarations: VariableDeclarator[18,27]
          id: Identifier[18,23] name="later"
          init: Literal[26,27] value=1 raw="1"
      body[1]: ExpressionStatement[29,44]
        expression: CallExpression[29,43]
          callee: Identifier[29,30] name="g"
          arguments: ArrowFunctionExpression[31,42] expression
            body: Identifier[37,42] name="later"
      body[2]: ReturnStatement[45,57]
        argument: Identifier[52,57] name="later"
  body[1]: ExpressionStatement[60,67]
    expression: CallExpression[60,67]
      callee: Identifier[60,62] name="it"
      arguments: CallExpression[63,66]
        callee: Identifier[63,64] name="f"
```

## prints {"mode":"beautify"}: code

```
function f() {
  let later = 1;
  g(() => later);
  return later;
}
it(f());
```

## prints {"mode":"minify"}: code

```
function f(){let later=1;g(()=>later);return later}it(f());
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
function f(){return g(()=>1),1}it(f());
```

## prints {"mode":"copy"}: code

```
function f(){ let later = 1; g(() => later); return later } it(f())
```
