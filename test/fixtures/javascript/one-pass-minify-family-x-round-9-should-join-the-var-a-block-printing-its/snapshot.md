## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] ([14,15] )[15,16] ;[16,17] {[17,18] var[18,21] name[22,23] =[23,24] num[24,25] }[25,26] {[26,27] var[27,30] name[31,32] =[32,33] name[33,34] ([34,35] name[35,36] )[36,37] }[37,38] return[38,44] [[44,45] name[45,46] ,[46,47] name[47,48] ][48,49] }[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: FunctionDeclaration[0,50]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,50]
      body[0]: ExpressionStatement[13,17]
        expression: CallExpression[13,16]
          callee: Identifier[13,14] name="g"
      body[1]: BlockStatement[17,26]
        body: VariableDeclaration[18,25] kind="var"
          declarations: VariableDeclarator[22,25]
            id: Identifier[22,23] name="a"
            init: Literal[24,25] value=1 raw="1"
      body[2]: BlockStatement[26,38]
        body: VariableDeclaration[27,37] kind="var"
          declarations: VariableDeclarator[31,37]
            id: Identifier[31,32] name="b"
            init: CallExpression[33,37]
              callee: Identifier[33,34] name="g"
              arguments: Identifier[35,36] name="a"
      body[3]: ReturnStatement[38,49]
        argument: ArrayExpression[44,49]
          elements[0]: Identifier[45,46] name="a"
          elements[1]: Identifier[47,48] name="b"
```

## prints {"mode":"beautify"}: code

```
function f() {
  g();
  {
    var a = 1;
  }
  {
    var b = g(a);
  }
  return [a, b];
}
```

## prints {"mode":"minify"}: code

```
function f(){g();{var a=1}{var b=g(a)}return[a,b]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){return g(),[1,g(1)]}
```

## prints {"mode":"copy"}: code

```
function f(){g();{var a=1}{var b=g(a)}return[a,b]}
```
