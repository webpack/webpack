## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] )[18,19] {[20,21] var[22,25] name[26,32] =[33,34] num[35,36] ;[36,37] string[38,50|39,49]="use strict" ;[50,51] return[52,58] this[59,63] ==/!=/===/!==[64,67] name[68,77] ;[77,78] }[79,80] function[81,89] name[90,103] ([103,104] )[104,105] {[106,107] function[108,116] name[117,123] ([123,124] )[124,125] {[126,127] }[127,128] string[129,141|130,140]="use strict" ;[141,142] return[143,149] this[150,154] ==/!=/===/!==[155,158] name[159,168] ;[168,169] }[170,171] function[172,180] name[181,196] ([196,197] )[197,198] {[199,200] try[201,204] {[205,206] var[207,210] name[211,217] ;[217,218] }[219,220] finally[221,228] {[229,230] }[231,232] string[233,245|234,244]="use strict" ;[245,246] return[247,253] this[254,258] ==/!=/===/!==[259,262] name[263,272] ;[272,273] }[274,275] function[276,284] name[285,298] ([298,299] )[299,300] {[301,302] try[303,306] {[307,308] }[309,310] catch[311,316] ([317,318] name[318,323] )[323,324] {[325,326] }[327,328] string[329,341|330,340]="use strict" ;[341,342] return[343,349] this[350,354] ==/!=/===/!==[355,358] name[359,368] ;[368,369] }[370,371] name[372,379] .[379,380] name[380,383] ([383,384] name[384,392] ([392,393] )[393,394] ,[394,395] name[396,409] ([409,410] )[410,411] ,[411,412] name[413,428] ([428,429] )[429,430] ,[430,431] name[432,445] ([445,446] )[446,447] )[447,448] ;[448,449] end=450
```

## parses: tree

```
Program[0,450] sourceType="module"
  body[0]: FunctionDeclaration[0,80]
    id: Identifier[9,17] name="dropsVar"
    body: BlockStatement[20,80]
      body[0]: VariableDeclaration[22,37] kind="var"
        declarations: VariableDeclarator[26,36]
          id: Identifier[26,32] name="unused"
          init: Literal[35,36] value=1 raw="1"
      body[1]: ExpressionStatement[38,51]
        expression: Literal[38,50] value="use strict" raw="\"use strict\""
      body[2]: ReturnStatement[52,78]
        argument: BinaryExpression[59,77] operator="==="
          left: ThisExpression[59,63]
          right: Identifier[68,77] name="undefined"
  body[1]: FunctionDeclaration[81,171]
    id: Identifier[90,103] name="dropsFunction"
    body: BlockStatement[106,171]
      body[0]: FunctionDeclaration[108,128]
        id: Identifier[117,123] name="unused"
        body: BlockStatement[126,128]
      body[1]: ExpressionStatement[129,142]
        expression: Literal[129,141] value="use strict" raw="\"use strict\""
      body[2]: ReturnStatement[143,169]
        argument: BinaryExpression[150,168] operator="==="
          left: ThisExpression[150,154]
          right: Identifier[159,168] name="undefined"
  body[2]: FunctionDeclaration[172,275]
    id: Identifier[181,196] name="dropsTryFinally"
    body: BlockStatement[199,275]
      body[0]: TryStatement[201,232]
        block: BlockStatement[205,220]
          body: VariableDeclaration[207,218] kind="var"
            declarations: VariableDeclarator[211,217]
              id: Identifier[211,217] name="unused"
        finalizer: BlockStatement[229,232]
      body[1]: ExpressionStatement[233,246]
        expression: Literal[233,245] value="use strict" raw="\"use strict\""
      body[2]: ReturnStatement[247,273]
        argument: BinaryExpression[254,272] operator="==="
          left: ThisExpression[254,258]
          right: Identifier[263,272] name="undefined"
  body[3]: FunctionDeclaration[276,371]
    id: Identifier[285,298] name="dropsTryCatch"
    body: BlockStatement[301,371]
      body[0]: TryStatement[303,328]
        block: BlockStatement[307,310]
        handler: CatchClause[311,328]
          param: Identifier[318,323] name="error"
          body: BlockStatement[325,328]
      body[1]: ExpressionStatement[329,342]
        expression: Literal[329,341] value="use strict" raw="\"use strict\""
      body[2]: ReturnStatement[343,369]
        argument: BinaryExpression[350,368] operator="==="
          left: ThisExpression[350,354]
          right: Identifier[359,368] name="undefined"
  body[4]: ExpressionStatement[372,449]
    expression: CallExpression[372,448]
      callee: MemberExpression[372,383]
        object: Identifier[372,379] name="console"
        property: Identifier[380,383] name="log"
      arguments[0]: CallExpression[384,394]
        callee: Identifier[384,392] name="dropsVar"
      arguments[1]: CallExpression[396,411]
        callee: Identifier[396,409] name="dropsFunction"
      arguments[2]: CallExpression[413,430]
        callee: Identifier[413,428] name="dropsTryFinally"
      arguments[3]: CallExpression[432,447]
        callee: Identifier[432,445] name="dropsTryCatch"
```

## prints {"mode":"beautify"}: code

```
function dropsVar() {
  var unused = 1;
  "use strict";
  return this === undefined;
}
function dropsFunction() {
  function unused() {}
  "use strict";
  return this === undefined;
}
function dropsTryFinally() {
  try {
    var unused;
  } finally {}
  "use strict";
  return this === undefined;
}
function dropsTryCatch() {
  try {} catch (error) {}
  "use strict";
  return this === undefined;
}
console.log(dropsVar(), dropsFunction(), dropsTryFinally(), dropsTryCatch());
```

## prints {"mode":"minify"}: code

```
function dropsVar(){var unused=1;"use strict";return this===undefined}function dropsFunction(){function unused(){}"use strict";return this===undefined}function dropsTryFinally(){try{var unused}finally{}"use strict";return this===undefined}function dropsTryCatch(){try{}catch(error){}"use strict";return this===undefined}console.log(dropsVar(),dropsFunction(),dropsTryFinally(),dropsTryCatch());
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false}: code

```
function dropsVar(){;"use strict";return this===void 0}function dropsFunction(){;"use strict";return this===void 0}function dropsTryFinally(){;"use strict";return this===void 0}function dropsTryCatch(){;"use strict";return this===void 0}console.log(dropsVar(),dropsFunction(),dropsTryFinally(),dropsTryCatch());
```

## prints {"mode":"copy"}: code

```
function dropsVar() { var unused = 1; "use strict"; return this === undefined; }
function dropsFunction() { function unused() {} "use strict"; return this === undefined; }
function dropsTryFinally() { try { var unused; } finally { } "use strict"; return this === undefined; }
function dropsTryCatch() { try { } catch (error) { } "use strict"; return this === undefined; }
console.log(dropsVar(), dropsFunction(), dropsTryFinally(), dropsTryCatch());

```
