## tokenizes: tokens

```
var[0,3] name[4,9] ,[9,10] name[10,15] ;[15,16] name[16,21] function[22,30] name[31,32] ([32,33] )[33,34] {[34,35] function[35,43] name[44,45] ([45,46] )[46,47] {[47,48] name[48,53] =[53,54] num[54,55] }[55,56] name[56,57] ([57,58] )[58,59] }[59,60] name[60,61] ([61,62] )[62,63] ;[63,64] name[64,69] function[70,78] name[79,80] ([80,81] )[81,82] {[82,83] ([83,84] function[84,92] ([92,93] )[93,94] {[94,95] name[95,100] =[100,101] num[101,102] }[102,103] )[103,104] ([104,105] )[105,106] ;[106,107] name[107,108] =[108,109] function[109,117] ([117,118] )[118,119] {[119,120] return[120,126] name[127,132] }[132,133] ([133,134] )[134,135] }[135,136] name[136,137] ([137,138] )[138,139] ;[139,140] function[140,148] *[148,149] name[149,150] ([150,151] )[151,152] {[152,153] ([153,154] function[154,162] ([162,163] )[163,164] {[164,165] name[165,170] =[170,171] num[171,172] }[172,173] )[173,174] ([174,175] )[175,176] }[176,177] name[177,178] ([178,179] )[179,180] .[180,181] name[181,185] ([185,186] )[186,187] ;[187,188] name[188,189] ([189,190] name[190,195] ,[195,196] name[196,201] )[201,202] end=202
```

## parses: tree

```
Program[0,202] sourceType="script"
  body[0]: VariableDeclaration[0,16] kind="var"
    declarations[0]: VariableDeclarator[4,9]
      id: Identifier[4,9] name="await"
    declarations[1]: VariableDeclarator[10,15]
      id: Identifier[10,15] name="yield"
  body[1]: FunctionDeclaration[16,60] async
    id: Identifier[31,32] name="a"
    body: BlockStatement[34,60]
      body[0]: FunctionDeclaration[35,56]
        id: Identifier[44,45] name="b"
        body: BlockStatement[47,56]
          body: ExpressionStatement[48,55]
            expression: AssignmentExpression[48,55] operator="="
              left: Identifier[48,53] name="await"
              right: Literal[54,55] value=1 raw="1"
      body[1]: ExpressionStatement[56,59]
        expression: CallExpression[56,59]
          callee: Identifier[56,57] name="b"
  body[2]: ExpressionStatement[60,64]
    expression: CallExpression[60,63]
      callee: Identifier[60,61] name="a"
  body[3]: FunctionDeclaration[64,136] async
    id: Identifier[79,80] name="c"
    body: BlockStatement[82,136]
      body[0]: ExpressionStatement[83,107]
        expression: CallExpression[83,106]
          callee: FunctionExpression[84,103]
            body: BlockStatement[94,103]
              body: ExpressionStatement[95,102]
                expression: AssignmentExpression[95,102] operator="="
                  left: Identifier[95,100] name="await"
                  right: Literal[101,102] value=2 raw="2"
      body[1]: ExpressionStatement[107,135]
        expression: AssignmentExpression[107,135] operator="="
          left: Identifier[107,108] name="x"
          right: CallExpression[109,135]
            callee: FunctionExpression[109,133]
              body: BlockStatement[119,133]
                body: ReturnStatement[120,132]
                  argument: Identifier[127,132] name="await"
  body[4]: ExpressionStatement[136,140]
    expression: CallExpression[136,139]
      callee: Identifier[136,137] name="c"
  body[5]: FunctionDeclaration[140,177] generator
    id: Identifier[149,150] name="d"
    body: BlockStatement[152,177]
      body: ExpressionStatement[153,176]
        expression: CallExpression[153,176]
          callee: FunctionExpression[154,173]
            body: BlockStatement[164,173]
              body: ExpressionStatement[165,172]
                expression: AssignmentExpression[165,172] operator="="
                  left: Identifier[165,170] name="yield"
                  right: Literal[171,172] value=1 raw="1"
  body[6]: ExpressionStatement[177,188]
    expression: CallExpression[177,187]
      callee: MemberExpression[177,185]
        object: CallExpression[177,180]
          callee: Identifier[177,178] name="d"
        property: Identifier[181,185] name="next"
  body[7]: ExpressionStatement[188,202]
    expression: CallExpression[188,202]
      callee: Identifier[188,189] name="g"
      arguments[0]: Identifier[190,195] name="await"
      arguments[1]: Identifier[196,201] name="yield"
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:4)
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":false}}: code

```
var await,yield;(async function(){(function(){await=1})()})();(async function(){(function(){await=2})();x=function(){return await}()})();(function*(){(function(){yield=1})()})().next();g(await,yield);
```
