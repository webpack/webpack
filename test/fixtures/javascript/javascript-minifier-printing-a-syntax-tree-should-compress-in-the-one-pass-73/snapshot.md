## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] ([14,15] this[15,19] )[19,20] ;[20,21] return[21,27] num[28,29] }[29,30] name[30,31] =[31,32] name[32,33] ([33,34] )[34,35] ;[35,36] function[36,44] name[45,46] ([46,47] )[47,48] {[48,49] name[49,50] ([50,51] name[51,60] )[60,61] ;[61,62] return[62,68] num[69,70] }[70,71] name[71,72] =[72,73] name[73,74] ([74,75] )[75,76] ;[76,77] function[77,85] name[86,87] ([87,88] )[88,89] {[89,90] name[90,91] ([91,92] new[92,95] .[95,96] name[96,102] )[102,103] ;[103,104] return[104,110] num[111,112] }[112,113] name[113,114] =[114,115] name[115,116] ([116,117] )[117,118] ;[118,119] function[119,127] name[128,129] ([129,130] )[130,131] {[131,132] name[132,133] ([133,134] name[134,135] )[135,136] ;[136,137] return[137,143] num[144,145] }[145,146] name[146,147] =[147,148] name[148,149] ([149,150] )[150,151] end=151
```

## parses: tree

```
Program[0,151] sourceType="module"
  body[0]: FunctionDeclaration[0,30]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,30]
      body[0]: ExpressionStatement[13,21]
        expression: CallExpression[13,20]
          callee: Identifier[13,14] name="g"
          arguments: ThisExpression[15,19]
      body[1]: ReturnStatement[21,29]
        argument: Literal[28,29] value=1 raw="1"
  body[1]: ExpressionStatement[30,36]
    expression: AssignmentExpression[30,35] operator="="
      left: Identifier[30,31] name="x"
      right: CallExpression[32,35]
        callee: Identifier[32,33] name="f"
  body[2]: FunctionDeclaration[36,71]
    id: Identifier[45,46] name="h"
    body: BlockStatement[48,71]
      body[0]: ExpressionStatement[49,62]
        expression: CallExpression[49,61]
          callee: Identifier[49,50] name="g"
          arguments: Identifier[51,60] name="arguments"
      body[1]: ReturnStatement[62,70]
        argument: Literal[69,70] value=1 raw="1"
  body[3]: ExpressionStatement[71,77]
    expression: AssignmentExpression[71,76] operator="="
      left: Identifier[71,72] name="y"
      right: CallExpression[73,76]
        callee: Identifier[73,74] name="h"
  body[4]: FunctionDeclaration[77,113]
    id: Identifier[86,87] name="k"
    body: BlockStatement[89,113]
      body[0]: ExpressionStatement[90,104]
        expression: CallExpression[90,103]
          callee: Identifier[90,91] name="g"
          arguments: MetaProperty[92,102]
            meta: Identifier[92,95] name="new"
            property: Identifier[96,102] name="target"
      body[1]: ReturnStatement[104,112]
        argument: Literal[111,112] value=1 raw="1"
  body[5]: ExpressionStatement[113,119]
    expression: AssignmentExpression[113,118] operator="="
      left: Identifier[113,114] name="z"
      right: CallExpression[115,118]
        callee: Identifier[115,116] name="k"
  body[6]: FunctionDeclaration[119,146]
    id: Identifier[128,129] name="m"
    body: BlockStatement[131,146]
      body[0]: ExpressionStatement[132,137]
        expression: CallExpression[132,136]
          callee: Identifier[132,133] name="g"
          arguments: Identifier[134,135] name="m"
      body[1]: ReturnStatement[137,145]
        argument: Literal[144,145] value=1 raw="1"
  body[7]: ExpressionStatement[146,151]
    expression: AssignmentExpression[146,151] operator="="
      left: Identifier[146,147] name="w"
      right: CallExpression[148,151]
        callee: Identifier[148,149] name="m"
```

## prints {"mode":"beautify"}: code

```
function f() {
  g(this);
  return 1;
}
x = f();
function h() {
  g(arguments);
  return 1;
}
y = h();
function k() {
  g(new.target);
  return 1;
}
z = k();
function m() {
  g(m);
  return 1;
}
w = m();
```

## prints {"mode":"minify"}: code

```
function f(){g(this);return 1}x=f();function h(){g(arguments);return 1}y=h();function k(){g(new.target);return 1}z=k();function m(){g(m);return 1}w=m();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":false}}: code

```
x=function(){return g(this),1}(),y=function(){return g(arguments),1}(),z=function(){return g(new.target),1}();function m(){return g(m),1}w=m();
```

## prints {"mode":"copy"}: code

```
function f(){g(this);return 1}x=f();function h(){g(arguments);return 1}y=h();function k(){g(new.target);return 1}z=k();function m(){g(m);return 1}w=m()
```
