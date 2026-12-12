## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,16] ,[16,17] name[17,21] )[21,22] {[22,23] var[23,26] name[27,37]="delta" =[37,38] name[38,43] +/-[43,44] name[44,48] ;[48,49] name[49,50] ([50,51] name[51,61]="delta" ,[61,62] name[62,72]="delta" *[72,73] num[73,74] ,[74,75] num[75,76] ,[76,77] num[77,78] ,[78,79] num[79,80] ,[80,81] num[81,82] ,[82,83] num[83,84] ,[84,85] num[85,86] )[86,87] }[87,88] name[88,89] ([89,90] name[90,91] )[91,92] end=92
```

## parses: tree

```
Program[0,92] sourceType="module"
  body[0]: FunctionDeclaration[0,88]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,16] name="alpha"
    params[1]: Identifier[17,21] name="beta"
    body: BlockStatement[22,88]
      body[0]: VariableDeclaration[23,49] kind="var"
        declarations: VariableDeclarator[27,48]
          id: Identifier[27,37] name="delta"
          init: BinaryExpression[38,48] operator="+"
            left: Identifier[38,43] name="alpha"
            right: Identifier[44,48] name="beta"
      body[1]: ExpressionStatement[49,87]
        expression: CallExpression[49,87]
          callee: Identifier[49,50] name="g"
          arguments[0]: Identifier[51,61] name="delta"
          arguments[1]: BinaryExpression[62,74] operator="*"
            left: Identifier[62,72] name="delta"
            right: Literal[73,74] value=7 raw="7"
          arguments[2]: Literal[75,76] value=6 raw="6"
          arguments[3]: Literal[77,78] value=5 raw="5"
          arguments[4]: Literal[79,80] value=4 raw="4"
          arguments[5]: Literal[81,82] value=3 raw="3"
          arguments[6]: Literal[83,84] value=2 raw="2"
          arguments[7]: Literal[85,86] value=1 raw="1"
  body[1]: ExpressionStatement[88,92]
    expression: CallExpression[88,92]
      callee: Identifier[88,89] name="g"
      arguments: Identifier[90,91] name="f"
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
function f(alpha,beta){var \u0064elta=alpha+beta;g(\u0064elta,\u0064elta*7,6,5,4,3,2,1)}g(f)
```
