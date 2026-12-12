## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,16] ,[16,17] name[17,21] )[21,22] {[22,23] var[23,26] name[27,32] =[32,33] name[33,38] +/-[38,39] name[39,43] ;[43,44] name[44,45] ([45,46] name[46,51] ,[51,52] name[52,57] *[57,58] num[58,61]=7 ,[61,62] num[62,65]=6 ,[65,66] num[66,69]=5 ,[69,70] num[70,73]=4 ,[73,74] num[74,77]=3 ,[77,78] num[78,81]=2 ,[81,82] num[82,85]=1 )[85,86] }[86,87] name[87,88] ([88,89] name[89,90] )[90,91] end=91
```

## parses: tree

```
Program[0,91] sourceType="module"
  body[0]: FunctionDeclaration[0,87]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,16] name="alpha"
    params[1]: Identifier[17,21] name="beta"
    body: BlockStatement[22,87]
      body[0]: VariableDeclaration[23,44] kind="var"
        declarations: VariableDeclarator[27,43]
          id: Identifier[27,32] name="delta"
          init: BinaryExpression[33,43] operator="+"
            left: Identifier[33,38] name="alpha"
            right: Identifier[39,43] name="beta"
      body[1]: ExpressionStatement[44,86]
        expression: CallExpression[44,86]
          callee: Identifier[44,45] name="g"
          arguments[0]: Identifier[46,51] name="delta"
          arguments[1]: BinaryExpression[52,61] operator="*"
            left: Identifier[52,57] name="delta"
            right: Literal[58,61] value=7 raw="0x7"
          arguments[2]: Literal[62,65] value=6 raw="0x6"
          arguments[3]: Literal[66,69] value=5 raw="0x5"
          arguments[4]: Literal[70,73] value=4 raw="0x4"
          arguments[5]: Literal[74,77] value=3 raw="0x3"
          arguments[6]: Literal[78,81] value=2 raw="0x2"
          arguments[7]: Literal[82,85] value=1 raw="0x1"
  body[1]: ExpressionStatement[87,91]
    expression: CallExpression[87,91]
      callee: Identifier[87,88] name="g"
      arguments: Identifier[89,90] name="f"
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
function f(alpha,beta){var delta=alpha+beta;g(delta,delta*0x7,0x6,0x5,0x4,0x3,0x2,0x1)}g(f)
```
