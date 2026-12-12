## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] var[16,19] name[20,21] =[22,23] [[24,25] name[25,26] ][26,27] ;[27,28] name[29,30] ([30,31] name[31,32] ([32,33] )[33,34] ,[34,35] name[36,37] )[37,38] ;[38,39] }[40,41] function[42,50] name[51,52] ([52,53] name[53,54] )[54,55] {[56,57] function[58,66] name[67,68] ([68,69] )[69,70] {[71,72] }[72,73] var[74,77] name[78,79] =[80,81] {[82,83] name[84,85] :[85,86] name[87,88] ,[88,89] name[90,91] :[91,92] name[93,94] }[95,96] ;[96,97] name[98,99] ([99,100] name[100,101] ([101,102] )[102,103] ,[103,104] name[105,106] .[106,107] name[107,108] ([108,109] )[109,110] )[110,111] ;[111,112] }[113,114] function[115,123] name[124,125] ([125,126] name[126,127] )[127,128] {[129,130] var[131,134] name[135,136] =[137,138] [[139,140] name[140,141] ][141,142] ;[142,143] name[144,145] ([145,146] name[146,155] [[155,156] num[156,157] ][157,158] =[159,160] num[161,162] ,[162,163] name[164,165] )[165,166] ;[166,167] }[168,169] function[170,178] name[179,180] ([180,181] name[181,182] )[182,183] {[184,185] name[186,187] =[188,189] num[190,191] ;[191,192] var[193,196] name[197,198] =[199,200] [[201,202] name[202,203] ][203,204] ;[204,205] name[206,207] ([207,208] name[208,209] ([209,210] )[210,211] ,[211,212] name[213,214] )[214,215] ;[215,216] }[217,218] function[219,227] name[228,229] ([229,230] )[230,231] {[232,233] name[234,237] name[238,239] =[240,241] [[242,243] name[243,244] ][244,245] ;[245,246] name[247,248] ([248,249] name[249,250] ([250,251] )[251,252] ,[252,253] name[254,255] )[255,256] ;[256,257] name[258,261] name[262,263] =[264,265] num[266,267] ;[267,268] }[269,270] var[271,274] name[275,276] =[277,278] num[279,280] ;[280,281] function[282,290] name[291,292] ([292,293] )[293,294] {[295,296] var[297,300] name[301,302] =[303,304] [[305,306] name[306,307] ][307,308] ;[308,309] name[310,311] ([311,312] name[312,313] ([313,314] )[314,315] ,[315,316] name[317,318] )[318,319] ;[319,320] }[321,322] end=323
```

## parses: tree

```
Program[0,323] sourceType="module"
  body[0]: FunctionDeclaration[0,41]
    id: Identifier[9,10] name="a"
    params: Identifier[11,12] name="p"
    body: BlockStatement[14,41]
      body[0]: VariableDeclaration[16,28] kind="var"
        declarations: VariableDeclarator[20,27]
          id: Identifier[20,21] name="o"
          init: ArrayExpression[24,27]
            elements: Identifier[25,26] name="p"
      body[1]: ExpressionStatement[29,39]
        expression: CallExpression[29,38]
          callee: Identifier[29,30] name="h"
          arguments[0]: CallExpression[31,34]
            callee: Identifier[31,32] name="g"
          arguments[1]: Identifier[36,37] name="o"
  body[1]: FunctionDeclaration[42,114]
    id: Identifier[51,52] name="b"
    params: Identifier[53,54] name="p"
    body: BlockStatement[56,114]
      body[0]: FunctionDeclaration[58,73]
        id: Identifier[67,68] name="k"
        body: BlockStatement[71,73]
      body[1]: VariableDeclaration[74,97] kind="var"
        declarations: VariableDeclarator[78,96]
          id: Identifier[78,79] name="o"
          init: ObjectExpression[82,96]
            properties[0]: Property[84,88] kind="init"
              key: Identifier[84,85] name="p"
              value: Identifier[87,88] name="p"
            properties[1]: Property[90,94] kind="init"
              key: Identifier[90,91] name="k"
              value: Identifier[93,94] name="k"
      body[2]: ExpressionStatement[98,112]
        expression: CallExpression[98,111]
          callee: Identifier[98,99] name="h"
          arguments[0]: CallExpression[100,103]
            callee: Identifier[100,101] name="g"
          arguments[1]: CallExpression[105,110]
            callee: MemberExpression[105,108]
              object: Identifier[105,106] name="o"
              property: Identifier[107,108] name="k"
  body[2]: FunctionDeclaration[115,169]
    id: Identifier[124,125] name="c"
    params: Identifier[126,127] name="p"
    body: BlockStatement[129,169]
      body[0]: VariableDeclaration[131,143] kind="var"
        declarations: VariableDeclarator[135,142]
          id: Identifier[135,136] name="o"
          init: ArrayExpression[139,142]
            elements: Identifier[140,141] name="p"
      body[1]: ExpressionStatement[144,167]
        expression: CallExpression[144,166]
          callee: Identifier[144,145] name="h"
          arguments[0]: AssignmentExpression[146,162] operator="="
            left: MemberExpression[146,158] computed
              object: Identifier[146,155] name="arguments"
              property: Literal[156,157] value=0 raw="0"
            right: Literal[161,162] value=2 raw="2"
          arguments[1]: Identifier[164,165] name="o"
  body[3]: FunctionDeclaration[170,218]
    id: Identifier[179,180] name="d"
    params: Identifier[181,182] name="p"
    body: BlockStatement[184,218]
      body[0]: ExpressionStatement[186,192]
        expression: AssignmentExpression[186,191] operator="="
          left: Identifier[186,187] name="p"
          right: Literal[190,191] value=1 raw="1"
      body[1]: VariableDeclaration[193,205] kind="var"
        declarations: VariableDeclarator[197,204]
          id: Identifier[197,198] name="o"
          init: ArrayExpression[201,204]
            elements: Identifier[202,203] name="p"
      body[2]: ExpressionStatement[206,216]
        expression: CallExpression[206,215]
          callee: Identifier[206,207] name="h"
          arguments[0]: CallExpression[208,211]
            callee: Identifier[208,209] name="g"
          arguments[1]: Identifier[213,214] name="o"
  body[4]: FunctionDeclaration[219,270]
    id: Identifier[228,229] name="e"
    body: BlockStatement[232,270]
      body[0]: VariableDeclaration[234,246] kind="let"
        declarations: VariableDeclarator[238,245]
          id: Identifier[238,239] name="o"
          init: ArrayExpression[242,245]
            elements: Identifier[243,244] name="q"
      body[1]: ExpressionStatement[247,257]
        expression: CallExpression[247,256]
          callee: Identifier[247,248] name="h"
          arguments[0]: CallExpression[249,252]
            callee: Identifier[249,250] name="g"
          arguments[1]: Identifier[254,255] name="o"
      body[2]: VariableDeclaration[258,268] kind="let"
        declarations: VariableDeclarator[262,267]
          id: Identifier[262,263] name="q"
          init: Literal[266,267] value=1 raw="1"
  body[5]: VariableDeclaration[271,281] kind="var"
    declarations: VariableDeclarator[275,280]
      id: Identifier[275,276] name="t"
      init: Literal[279,280] value=1 raw="1"
  body[6]: FunctionDeclaration[282,322]
    id: Identifier[291,292] name="f"
    body: BlockStatement[295,322]
      body[0]: VariableDeclaration[297,309] kind="var"
        declarations: VariableDeclarator[301,308]
          id: Identifier[301,302] name="o"
          init: ArrayExpression[305,308]
            elements: Identifier[306,307] name="t"
      body[1]: ExpressionStatement[310,320]
        expression: CallExpression[310,319]
          callee: Identifier[310,311] name="h"
          arguments[0]: CallExpression[312,315]
            callee: Identifier[312,313] name="g"
          arguments[1]: Identifier[317,318] name="o"
```

## prints {"mode":"beautify"}: code

```
function a(p) {
  var o = [p];
  h(g(), o);
}
function b(p) {
  function k() {}
  var o = { p: p, k: k };
  h(g(), o.k());
}
function c(p) {
  var o = [p];
  h(arguments[0] = 2, o);
}
function d(p) {
  p = 1;
  var o = [p];
  h(g(), o);
}
function e() {
  let o = [q];
  h(g(), o);
  let q = 1;
}
var t = 1;
function f() {
  var o = [t];
  h(g(), o);
}
```

## prints {"mode":"minify"}: code

```
function a(p){var o=[p];h(g(),o)}function b(p){function k(){}var o={p:p,k:k};h(g(),o.k())}function c(p){var o=[p];h(arguments[0]=2,o)}function d(p){p=1;var o=[p];h(g(),o)}function e(){let o=[q];h(g(),o);let q=1}var t=1;function f(){var o=[t];h(g(),o)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function a(p){h(g(),[p])}function b(p){h(g(),{p:p,k:function(){}}.k())}function c(p){var o=[p];h(arguments[0]=2,o)}function d(p){h(g(),[1])}function e(){let o=[q];h(g(),o);let q=1}var t=1;function f(){var o=[t];h(g(),o)}
```

## prints {"mode":"copy"}: code

```
function a(p) { var o = [p]; h(g(), o); }
function b(p) { function k() {} var o = { p: p, k: k }; h(g(), o.k()); }
function c(p) { var o = [p]; h(arguments[0] = 2, o); }
function d(p) { p = 1; var o = [p]; h(g(), o); }
function e() { let o = [q]; h(g(), o); let q = 1; }
var t = 1;
function f() { var o = [t]; h(g(), o); }

```
