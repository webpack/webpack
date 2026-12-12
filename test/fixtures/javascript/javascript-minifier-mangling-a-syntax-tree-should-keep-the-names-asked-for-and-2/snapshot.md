## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[16,17] var[18,21] name[22,23] =[24,25] num[26,27] ,[27,28] name[29,30] =[31,32] num[33,34] ;[34,35] return[36,42] name[43,44] +/-[45,46] name[47,48] }[49,50] name[51,56] ([56,57] )[57,58] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body[0]: FunctionDeclaration[0,50]
    id: Identifier[9,14] name="outer"
    body: BlockStatement[16,50]
      body[0]: VariableDeclaration[18,35] kind="var"
        declarations[0]: VariableDeclarator[22,27]
          id: Identifier[22,23] name="a"
          init: Literal[26,27] value=1 raw="1"
        declarations[1]: VariableDeclarator[29,34]
          id: Identifier[29,30] name="b"
          init: Literal[33,34] value=2 raw="2"
      body[1]: ReturnStatement[36,48]
        argument: BinaryExpression[43,48] operator="+"
          left: Identifier[43,44] name="a"
          right: Identifier[47,48] name="b"
  body[1]: ExpressionStatement[51,58]
    expression: CallExpression[51,58]
      callee: Identifier[51,56] name="outer"
```

## prints {"mode":"beautify"}: code

```
function outer() {
  var a = 1, b = 2;
  return a + b;
}
outer();
```

## prints {"mode":"minify"}: code

```
function outer(){var a=1,b=2;return a+b}outer();
```

## prints {"mode":"minify","compress":false,"mangle":{"reserved":["n","t"]}}: code

```
function outer(){var r=1,u=2;return r+u}outer();
```

## prints {"mode":"copy"}: code

```
function outer(){ var a = 1, b = 2; return a + b } outer()
```
