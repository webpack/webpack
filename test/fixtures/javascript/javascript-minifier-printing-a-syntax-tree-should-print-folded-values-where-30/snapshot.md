## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,16] ,[16,17] name[17,21] )[21,22] {[22,23] var[23,26] name[27,32] =[32,33] name[33,38] +/-[38,39] name[39,43] ;[43,44] name[44,45] ([45,46] name[46,51] ,[51,52] name[52,57] *[57,58] num[58,59] ,[59,60] num[60,61] ,[61,62] num[62,63] ,[63,64] num[64,65] ,[65,66] num[66,67] ,[67,68] num[68,69] ,[69,70] num[70,71] )[71,72] }[72,73] name[73,74] ([74,75] name[75,76] )[76,77] end=77
```

## parses: tree

```
Program[0,77] sourceType="module"
  body[0]: FunctionDeclaration[0,73]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,16] name="alpha"
    params[1]: Identifier[17,21] name="beta"
    body: BlockStatement[22,73]
      body[0]: VariableDeclaration[23,44] kind="var"
        declarations: VariableDeclarator[27,43]
          id: Identifier[27,32] name="delta"
          init: BinaryExpression[33,43] operator="+"
            left: Identifier[33,38] name="alpha"
            right: Identifier[39,43] name="beta"
      body[1]: ExpressionStatement[44,72]
        expression: CallExpression[44,72]
          callee: Identifier[44,45] name="g"
          arguments[0]: Identifier[46,51] name="delta"
          arguments[1]: BinaryExpression[52,59] operator="*"
            left: Identifier[52,57] name="delta"
            right: Literal[58,59] value=7 raw="7"
          arguments[2]: Literal[60,61] value=6 raw="6"
          arguments[3]: Literal[62,63] value=5 raw="5"
          arguments[4]: Literal[64,65] value=4 raw="4"
          arguments[5]: Literal[66,67] value=3 raw="3"
          arguments[6]: Literal[68,69] value=2 raw="2"
          arguments[7]: Literal[70,71] value=1 raw="1"
  body[1]: ExpressionStatement[73,77]
    expression: CallExpression[73,77]
      callee: Identifier[73,74] name="g"
      arguments: Identifier[75,76] name="f"
```

## prints {"mode":"beautify"}: code

```
function f(alpha, beta) {
  var delta = alpha + beta;
  g(delta, delta * 7, 6, 5, 4, 3, 2, 1);
}
g(f);
```

## prints {"mode":"minify"}: code

```
function f(alpha,beta){var delta=alpha+beta;g(delta,delta*7,6,5,4,3,2,1)}g(f);
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
g(function(a,t){var e=a+t;g(e,e*7,6,5,4,3,2,1)});
```

## prints {"mode":"copy"}: code

```
function f(alpha,beta){var delta=alpha+beta;g(delta,delta*7,6,5,4,3,2,1)}g(f)
```
