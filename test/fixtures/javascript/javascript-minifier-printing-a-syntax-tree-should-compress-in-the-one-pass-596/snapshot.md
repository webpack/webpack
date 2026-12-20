## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] ([12,13] function[13,21] ([21,22] name[22,23] ,[23,24] name[24,25] ,[25,26] name[26,27] )[27,28] {[28,29] return[29,35] num[36,39] }[39,40] )[40,41] ([41,42] )[42,43] )[43,44] ;[44,45] name[45,52] .[52,53] name[53,56] ([56,57] function[57,65] ([65,66] name[66,67] ,[67,68] name[68,69] ,[69,70] name[70,71] )[71,72] {[72,73] return[73,79] name[80,81] }[81,82] ([82,83] )[83,84] )[84,85] ;[85,86] name[86,93] .[93,94] name[94,97] ([97,98] function[98,106] ([106,107] name[107,108] )[108,109] {[109,110] return[110,116] num[117,118] }[118,119] ([119,120] name[120,121] )[121,122] )[122,123] ;[123,124] function[124,132] name[133,134] ([134,135] name[135,136] )[136,137] {[137,138] name[138,145] .[145,146] name[146,149] ([149,150] function[150,158] ([158,159] name[159,160] ,[160,161] name[161,162] )[162,163] {[163,164] return[164,170] name[171,172] }[172,173] ([173,174] name[174,175] )[175,176] )[176,177] }[177,178] name[178,185] .[185,186] name[186,189] ([189,190] function[190,198] ([198,199] name[199,200] )[200,201] {[201,202] return[202,208] name[209,218] .[218,219] name[219,225] }[225,226] ([226,227] )[227,228] )[228,229] end=229
```

## parses: tree

```
Program[0,229] sourceType="module"
  body[0]: ExpressionStatement[0,45]
    expression: CallExpression[0,44]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[12,43]
        callee: FunctionExpression[13,40]
          params[0]: Identifier[22,23] name="x"
          params[1]: Identifier[24,25] name="y"
          params[2]: Identifier[26,27] name="z"
          body: BlockStatement[28,40]
            body: ReturnStatement[29,39]
              argument: Literal[36,39] value=123 raw="123"
  body[1]: ExpressionStatement[45,86]
    expression: CallExpression[45,85]
      callee: MemberExpression[45,56]
        object: Identifier[45,52] name="console"
        property: Identifier[53,56] name="log"
      arguments: CallExpression[57,84]
        callee: FunctionExpression[57,82]
          params[0]: Identifier[66,67] name="x"
          params[1]: Identifier[68,69] name="y"
          params[2]: Identifier[70,71] name="z"
          body: BlockStatement[72,82]
            body: ReturnStatement[73,81]
              argument: Identifier[80,81] name="z"
  body[2]: ExpressionStatement[86,124]
    expression: CallExpression[86,123]
      callee: MemberExpression[86,97]
        object: Identifier[86,93] name="console"
        property: Identifier[94,97] name="log"
      arguments: CallExpression[98,122]
        callee: FunctionExpression[98,119]
          params: Identifier[107,108] name="x"
          body: BlockStatement[109,119]
            body: ReturnStatement[110,118]
              argument: Literal[117,118] value=6 raw="6"
        arguments: Identifier[120,121] name="a"
  body[3]: FunctionDeclaration[124,178]
    id: Identifier[133,134] name="q"
    params: Identifier[135,136] name="b"
    body: BlockStatement[137,178]
      body: ExpressionStatement[138,177]
        expression: CallExpression[138,177]
          callee: MemberExpression[138,149]
            object: Identifier[138,145] name="console"
            property: Identifier[146,149] name="log"
          arguments: CallExpression[150,176]
            callee: FunctionExpression[150,173]
              params[0]: Identifier[159,160] name="x"
              params[1]: Identifier[161,162] name="y"
              body: BlockStatement[163,173]
                body: ReturnStatement[164,172]
                  argument: Identifier[171,172] name="x"
            arguments: Identifier[174,175] name="b"
  body[4]: ExpressionStatement[178,229]
    expression: CallExpression[178,229]
      callee: MemberExpression[178,189]
        object: Identifier[178,185] name="console"
        property: Identifier[186,189] name="log"
      arguments: CallExpression[190,228]
        callee: FunctionExpression[190,226]
          params: Identifier[199,200] name="x"
          body: BlockStatement[201,226]
            body: ReturnStatement[202,225]
              argument: MemberExpression[209,225]
                object: Identifier[209,218] name="arguments"
                property: Identifier[219,225] name="length"
```

## prints {"mode":"beautify"}: code

```
console.log(
  function (x, y, z) {
    return 123;
  }()
);
console.log(
  function (x, y, z) {
    return z;
  }()
);
console.log(
  function (x) {
    return 6;
  }(a)
);
function q(b) {
  console.log(
    function (x, y) {
      return x;
    }(b)
  );
}
console.log(
  function (x) {
    return arguments.length;
  }()
);
```

## prints {"mode":"minify"}: code

```
console.log(function(x,y,z){return 123}());console.log(function(x,y,z){return z}());console.log(function(x){return 6}(a));function q(b){console.log(function(x,y){return x}(b))}console.log(function(x){return arguments.length}());
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
console.log(123),console.log(void 0),console.log((a,6));function q(n){console.log(n)}console.log(function(n){return arguments.length}());
```

## prints {"mode":"copy"}: code

```
console.log((function(x,y,z){return 123})());console.log(function(x,y,z){return z}());console.log(function(x){return 6}(a));function q(b){console.log(function(x,y){return x}(b))}console.log(function(x){return arguments.length}())
```
