## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] if[12,14] ([14,15] !/~[15,16] name[16,17] )[17,18] return[18,24] ;[24,25] function[25,33] name[34,35] ([35,36] )[36,37] {[37,38] }[38,39] }[39,40] )[40,41] ([41,42] )[42,43] ;[43,44] name[44,45] ([45,46] )[46,47] ;[47,48] ([48,49] function[49,57] ([57,58] )[58,59] {[59,60] return[60,66] ;[66,67] var[67,70] name[71,72] }[72,73] )[73,74] ([74,75] )[75,76] ;[76,77] name[77,78] ([78,79] )[79,80] ;[80,81] if[81,83] ([83,84] name[84,85] )[85,86] ([86,87] function[87,95] ([95,96] name[96,97] )[97,98] {[98,99] return[99,105] }[105,106] )[106,107] ([107,108] this[108,112] )[112,113] ;[113,114] ([114,115] ([115,116] )[116,117] =>[117,119] {[119,120] return[120,126] ;[126,127] var[127,130] name[131,132] }[132,133] )[133,134] ([134,135] )[135,136] ;[136,137] ([137,138] function[138,146] ([146,147] )[147,148] {[148,149] if[149,151] ([151,152] num[152,153] )[153,154] return[154,160] num[161,162] ;[162,163] else[163,167] return[168,174] num[175,176] }[176,177] )[177,178] ([178,179] )[179,180] ;[180,181] name[181,182] ([182,183] function[183,191] ([191,192] )[192,193] {[193,194] return[194,200] ;[200,201] var[201,204] name[205,206] }[206,207] ([207,208] )[208,209] )[209,210] end=210
```

## parses: tree

```
Program[0,210] sourceType="module"
  body[0]: ExpressionStatement[0,44]
    expression: CallExpression[0,43]
      callee: FunctionExpression[1,40]
        body: BlockStatement[11,40]
          body[0]: IfStatement[12,25]
            test: UnaryExpression[15,17] prefix operator="!"
              argument: Identifier[16,17] name="w"
            consequent: ReturnStatement[18,25]
          body[1]: FunctionDeclaration[25,39]
            id: Identifier[34,35] name="f"
            body: BlockStatement[37,39]
  body[1]: ExpressionStatement[44,48]
    expression: CallExpression[44,47]
      callee: Identifier[44,45] name="a"
  body[2]: ExpressionStatement[48,77]
    expression: CallExpression[48,76]
      callee: FunctionExpression[49,73]
        body: BlockStatement[59,73]
          body[0]: ReturnStatement[60,67]
          body[1]: VariableDeclaration[67,72] kind="var"
            declarations: VariableDeclarator[71,72]
              id: Identifier[71,72] name="v"
  body[3]: ExpressionStatement[77,81]
    expression: CallExpression[77,80]
      callee: Identifier[77,78] name="b"
  body[4]: IfStatement[81,114]
    test: Identifier[84,85] name="c"
    consequent: ExpressionStatement[86,114]
      expression: CallExpression[86,113]
        callee: FunctionExpression[87,106]
          params: Identifier[96,97] name="r"
          body: BlockStatement[98,106]
            body: ReturnStatement[99,105]
        arguments: ThisExpression[108,112]
  body[5]: ExpressionStatement[114,137]
    expression: CallExpression[114,136]
      callee: ArrowFunctionExpression[115,133]
        body: BlockStatement[119,133]
          body[0]: ReturnStatement[120,127]
          body[1]: VariableDeclaration[127,132] kind="var"
            declarations: VariableDeclarator[131,132]
              id: Identifier[131,132] name="v"
  body[6]: ExpressionStatement[137,181]
    expression: CallExpression[137,180]
      callee: FunctionExpression[138,177]
        body: BlockStatement[148,177]
          body: IfStatement[149,176]
            test: Literal[152,153] value=1 raw="1"
            consequent: ReturnStatement[154,163]
              argument: Literal[161,162] value=2 raw="2"
            alternate: ReturnStatement[168,176]
              argument: Literal[175,176] value=3 raw="3"
  body[7]: ExpressionStatement[181,210]
    expression: CallExpression[181,210]
      callee: Identifier[181,182] name="d"
      arguments: CallExpression[183,209]
        callee: FunctionExpression[183,207]
          body: BlockStatement[193,207]
            body[0]: ReturnStatement[194,201]
            body[1]: VariableDeclaration[201,206] kind="var"
              declarations: VariableDeclarator[205,206]
                id: Identifier[205,206] name="v"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    if (!w) return;
    function f() {}
  }
)();
a();
(
  function () {
    return;
    var v;
  }
)();
b();
if (c) (
  function (r) {
    return;
  }
)(this);
(
  () => {
    return;
    var v;
  }
)();
(
  function () {
    if (1) return 2; else return 3;
  }
)();
d(
  function () {
    return;
    var v;
  }()
);
```

## prints {"mode":"minify"}: code

```
(function(){if(!w)return;function f(){}})();a();(function(){return;var v})();b();if(c)(function(r){return})(this);(()=>{return;var v})();(function(){if(1)return 2;else return 3})();d(function(){return;var v}());
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
!function(){w}(),a(),b(),c,d(void 0);
```

## prints {"mode":"copy"}: code

```
(function(){if(!w)return;function f(){}})();a();(function(){return;var v})();b();if(c)(function(r){return})(this);(()=>{return;var v})();(function(){if(1)return 2;else return 3})();d(function(){return;var v}())
```
