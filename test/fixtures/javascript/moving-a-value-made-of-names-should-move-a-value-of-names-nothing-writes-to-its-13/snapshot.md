## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] name[14,19] function[20,28] name[29,30] ([30,31] )[31,32] {[32,33] var[33,36] name[37,38] =[38,39] !/~[39,40] name[40,41] ;[41,42] name[42,47] name[48,49] ;[49,50] return[50,56] name[57,58] }[58,59] var[59,62] name[63,64] =[64,65] name[65,66] ([66,67] )[67,68] ,[68,69] name[69,70] =[70,71] num[71,72] ;[72,73] return[73,79] name[80,81] }[81,82] name[82,83] ([83,84] num[84,85] )[85,86] end=86
```

## parses: tree

```
Program[0,86] sourceType="module"
  body[0]: FunctionDeclaration[0,82]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="p"
    body: BlockStatement[13,82]
      body[0]: FunctionDeclaration[14,59] async
        id: Identifier[29,30] name="i"
        body: BlockStatement[32,59]
          body[0]: VariableDeclaration[33,42] kind="var"
            declarations: VariableDeclarator[37,41]
              id: Identifier[37,38] name="n"
              init: UnaryExpression[39,41] prefix operator="!"
                argument: Identifier[40,41] name="r"
          body[1]: ExpressionStatement[42,50]
            expression: AwaitExpression[42,49]
              argument: Identifier[48,49] name="p"
          body[2]: ReturnStatement[50,58]
            argument: Identifier[57,58] name="n"
      body[1]: VariableDeclaration[59,73] kind="var"
        declarations[0]: VariableDeclarator[63,68]
          id: Identifier[63,64] name="t"
          init: CallExpression[65,68]
            callee: Identifier[65,66] name="i"
        declarations[1]: VariableDeclarator[69,72]
          id: Identifier[69,70] name="r"
          init: Literal[71,72] value=1 raw="1"
      body[2]: ReturnStatement[73,81]
        argument: Identifier[80,81] name="t"
  body[1]: ExpressionStatement[82,86]
    expression: CallExpression[82,86]
      callee: Identifier[82,83] name="f"
      arguments: Literal[84,85] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function f(p) {
  async function i() {
    var n = !r;
    await p;
    return n;
  }
  var t = i(), r = 1;
  return t;
}
f(0);
```

## prints {"mode":"minify"}: code

```
function f(p){async function i(){var n=!r;await p;return n}var t=i(),r=1;return t}f(0);
```

## prints {"mode":"copy"}: code

```
function f(p){async function i(){var n=!r;await p;return n}var t=i(),r=1;return t}f(0)
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(p){var t=async function(){var n=!r;return await p,n}(),r=1;return t}f(0);
```
