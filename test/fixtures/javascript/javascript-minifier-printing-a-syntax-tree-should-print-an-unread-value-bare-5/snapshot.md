## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] var[12,15] name[16,17] =[17,18] num[18,19] ;[19,20] return[20,26] name[27,28] }[28,29] )[29,30] ([30,31] )[31,32] ;[32,33] ([33,34] function[34,42] ([42,43] )[43,44] {[44,45] name[45,48] name[49,50] =[50,51] num[51,52] ,[52,53] name[53,54] =[54,55] num[55,56] ;[56,57] return[57,63] name[64,65] +/-[65,66] name[66,67] }[67,68] )[68,69] ([69,70] )[70,71] ;[71,72] ([72,73] function[73,81] ([81,82] )[82,83] {[83,84] var[84,87] name[88,89] =[89,90] num[90,91] ;[91,92] const[92,97] name[98,99] =[99,100] {[100,101] name[101,102] }[102,103] ;[103,104] return[104,110] name[111,112] }[112,113] )[113,114] ([114,115] )[115,116] ;[116,117] ([117,118] function[118,126] ([126,127] name[127,128] )[128,129] {[129,130] return[130,136] name[137,138] }[138,139] )[139,140] ([140,141] name[141,142] ([142,143] )[143,144] )[144,145] ;[145,146] name[146,147] ([147,148] )[148,149] ;[149,150] ([150,151] function[151,159] ([159,160] name[160,161] )[161,162] {[162,163] return[163,169] name[170,171] }[171,172] )[172,173] ([173,174] num[174,175] )[175,176] ;[176,177] name[177,178] =[178,179] ([179,180] function[180,188] ([188,189] )[189,190] {[190,191] return[191,197] num[198,199] }[199,200] )[200,201] ([201,202] )[202,203] end=203
```

## parses: tree

```
Program[0,203] sourceType="module"
  body[0]: ExpressionStatement[0,33]
    expression: CallExpression[0,32]
      callee: FunctionExpression[1,29]
        body: BlockStatement[11,29]
          body[0]: VariableDeclaration[12,20] kind="var"
            declarations: VariableDeclarator[16,19]
              id: Identifier[16,17] name="x"
              init: Literal[18,19] value=1 raw="1"
          body[1]: ReturnStatement[20,28]
            argument: Identifier[27,28] name="x"
  body[1]: ExpressionStatement[33,72]
    expression: CallExpression[33,71]
      callee: FunctionExpression[34,68]
        body: BlockStatement[44,68]
          body[0]: VariableDeclaration[45,57] kind="let"
            declarations[0]: VariableDeclarator[49,52]
              id: Identifier[49,50] name="a"
              init: Literal[51,52] value=1 raw="1"
            declarations[1]: VariableDeclarator[53,56]
              id: Identifier[53,54] name="b"
              init: Literal[55,56] value=2 raw="2"
          body[1]: ReturnStatement[57,67]
            argument: BinaryExpression[64,67] operator="+"
              left: Identifier[64,65] name="a"
              right: Identifier[66,67] name="b"
  body[2]: ExpressionStatement[72,117]
    expression: CallExpression[72,116]
      callee: FunctionExpression[73,113]
        body: BlockStatement[83,113]
          body[0]: VariableDeclaration[84,92] kind="var"
            declarations: VariableDeclarator[88,91]
              id: Identifier[88,89] name="p"
              init: Literal[90,91] value=1 raw="1"
          body[1]: VariableDeclaration[92,104] kind="const"
            declarations: VariableDeclarator[98,103]
              id: Identifier[98,99] name="v"
              init: ObjectExpression[100,103]
                properties: Property[101,102] shorthand kind="init"
                  key: Identifier[101,102] name="p"
                  value: Identifier[101,102] name="p"
          body[2]: ReturnStatement[104,112]
            argument: Identifier[111,112] name="v"
  body[3]: ExpressionStatement[117,146]
    expression: CallExpression[117,145]
      callee: FunctionExpression[118,139]
        params: Identifier[127,128] name="a"
        body: BlockStatement[129,139]
          body: ReturnStatement[130,138]
            argument: Identifier[137,138] name="a"
      arguments: CallExpression[141,144]
        callee: Identifier[141,142] name="f"
  body[4]: ExpressionStatement[146,150]
    expression: CallExpression[146,149]
      callee: Identifier[146,147] name="g"
  body[5]: ExpressionStatement[150,177]
    expression: CallExpression[150,176]
      callee: FunctionExpression[151,172]
        params: Identifier[160,161] name="a"
        body: BlockStatement[162,172]
          body: ReturnStatement[163,171]
            argument: Identifier[170,171] name="a"
      arguments: Literal[174,175] value=1 raw="1"
  body[6]: ExpressionStatement[177,203]
    expression: AssignmentExpression[177,203] operator="="
      left: Identifier[177,178] name="x"
      right: CallExpression[179,203]
        callee: FunctionExpression[180,200]
          body: BlockStatement[190,200]
            body: ReturnStatement[191,199]
              argument: Literal[198,199] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var x = 1;
    return x;
  }
)();
(
  function () {
    let a = 1, b = 2;
    return a + b;
  }
)();
(
  function () {
    var p = 1;
    const v = { p: p };
    return v;
  }
)();
(
  function (a) {
    return a;
  }
)(f());
g();
(
  function (a) {
    return a;
  }
)(1);
x =
  function () {
    return 1;
  }();
```

## prints {"mode":"minify"}: code

```
(function(){var x=1;return x})();(function(){let a=1,b=2;return a+b})();(function(){var p=1;const v={p:p};return v})();(function(a){return a})(f());g();(function(a){return a})(1);x=function(){return 1}();
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
f(),g(),x=1;
```

## prints {"mode":"copy"}: code

```
(function(){var x=1;return x})();(function(){let a=1,b=2;return a+b})();(function(){var p=1;const v={p};return v})();(function(a){return a})(f());g();(function(a){return a})(1);x=(function(){return 1})()
```
