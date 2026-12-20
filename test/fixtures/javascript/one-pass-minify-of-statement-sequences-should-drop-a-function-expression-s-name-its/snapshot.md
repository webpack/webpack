## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] function[12,20] name[21,22] ([22,23] )[23,24] {[24,25] var[25,28] name[29,30] =[30,31] num[31,32] ;[32,33] return[33,39] name[40,41] }[41,42] ([42,43] )[43,44] ,[44,45] function[45,53] name[54,55] ([55,56] )[56,57] {[57,58] const[58,63] name[64,65] =[65,66] num[66,67] ;[67,68] return[68,74] name[75,76] }[76,77] ([77,78] )[78,79] ,[79,80] function[80,88] name[89,90] ([90,91] )[91,92] {[92,93] function[93,101] name[102,103] ([103,104] )[104,105] {[105,106] }[106,107] return[107,113] typeof[114,120] name[121,122] }[122,123] ([123,124] )[124,125] ,[125,126] function[126,134] name[135,136] ([136,137] name[137,138] )[138,139] {[139,140] return[140,146] name[147,148] }[148,149] ([149,150] num[150,151] )[151,152] ,[152,153] function[153,161] name[162,163] ([163,164] )[164,165] {[165,166] {[166,167] name[167,170] name[171,172] =[172,173] num[173,174] }[174,175] return[175,181] typeof[182,188] name[189,190] }[190,191] ([191,192] )[192,193] ,[193,194] typeof[194,200] function[201,209] name[210,211] ([211,212] name[212,213] =[213,214] name[214,215] )[215,216] {[216,217] var[217,220] name[221,222] ;[222,223] return[223,229] name[230,231] }[231,232] ([232,233] )[233,234] )[234,235] end=235
```

## parses: tree

```
Program[0,235] sourceType="module"
  body: ExpressionStatement[0,235]
    expression: CallExpression[0,235]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: CallExpression[12,44]
        callee: FunctionExpression[12,42]
          id: Identifier[21,22] name="x"
          body: BlockStatement[24,42]
            body[0]: VariableDeclaration[25,33] kind="var"
              declarations: VariableDeclarator[29,32]
                id: Identifier[29,30] name="x"
                init: Literal[31,32] value=1 raw="1"
            body[1]: ReturnStatement[33,41]
              argument: Identifier[40,41] name="x"
      arguments[1]: CallExpression[45,79]
        callee: FunctionExpression[45,77]
          id: Identifier[54,55] name="y"
          body: BlockStatement[57,77]
            body[0]: VariableDeclaration[58,68] kind="const"
              declarations: VariableDeclarator[64,67]
                id: Identifier[64,65] name="y"
                init: Literal[66,67] value=2 raw="2"
            body[1]: ReturnStatement[68,76]
              argument: Identifier[75,76] name="y"
      arguments[2]: CallExpression[80,125]
        callee: FunctionExpression[80,123]
          id: Identifier[89,90] name="z"
          body: BlockStatement[92,123]
            body[0]: FunctionDeclaration[93,107]
              id: Identifier[102,103] name="z"
              body: BlockStatement[105,107]
            body[1]: ReturnStatement[107,122]
              argument: UnaryExpression[114,122] prefix operator="typeof"
                argument: Identifier[121,122] name="z"
      arguments[3]: CallExpression[126,152]
        callee: FunctionExpression[126,149]
          id: Identifier[135,136] name="p"
          params: Identifier[137,138] name="p"
          body: BlockStatement[139,149]
            body: ReturnStatement[140,148]
              argument: Identifier[147,148] name="p"
        arguments: Literal[150,151] value=5 raw="5"
      arguments[4]: CallExpression[153,193]
        callee: FunctionExpression[153,191]
          id: Identifier[162,163] name="q"
          body: BlockStatement[165,191]
            body[0]: BlockStatement[166,175]
              body: VariableDeclaration[167,174] kind="let"
                declarations: VariableDeclarator[171,174]
                  id: Identifier[171,172] name="q"
                  init: Literal[173,174] value=1 raw="1"
            body[1]: ReturnStatement[175,190]
              argument: UnaryExpression[182,190] prefix operator="typeof"
                argument: Identifier[189,190] name="q"
      arguments[5]: UnaryExpression[194,234] prefix operator="typeof"
        argument: CallExpression[201,234]
          callee: FunctionExpression[201,232]
            id: Identifier[210,211] name="r"
            params: AssignmentPattern[212,215]
              left: Identifier[212,213] name="a"
              right: Identifier[214,215] name="r"
            body: BlockStatement[216,232]
              body[0]: VariableDeclaration[217,223] kind="var"
                declarations: VariableDeclarator[221,222]
                  id: Identifier[221,222] name="r"
              body[1]: ReturnStatement[223,231]
                argument: Identifier[230,231] name="a"
```

## prints {"mode":"beautify"}: code

```
console.log(
  function x() {
    var x = 1;
    return x;
  }(),
  function y() {
    const y = 2;
    return y;
  }(),
  function z() {
    function z() {}
    return typeof z;
  }(),
  function p(p) {
    return p;
  }(5),
  function q() {
    {
      let q = 1;
    }
    return typeof q;
  }(),
  typeof function r(a = r) {
    var r;
    return a;
  }()
);
```

## prints {"mode":"minify"}: code

```
console.log(function x(){var x=1;return x}(),function y(){const y=2;return y}(),function z(){function z(){}return typeof z}(),function p(p){return p}(5),function q(){{let q=1}return typeof q}(),typeof function r(a=r){var r;return a}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(1,2,"function",5,function q(){return typeof q}(),typeof function r(a=r){var r;return a}());
```

## prints {"mode":"copy"}: code

```
console.log(function x(){var x=1;return x}(),function y(){const y=2;return y}(),function z(){function z(){}return typeof z}(),function p(p){return p}(5),function q(){{let q=1}return typeof q}(),typeof function r(a=r){var r;return a}())
```
