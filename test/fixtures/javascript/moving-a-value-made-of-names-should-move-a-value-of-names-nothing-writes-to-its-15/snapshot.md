## tokenizes: tokens

```
function[0,8] *[8,9] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] name[16,17] ([17,18] function[18,26] ([26,27] )[27,28] {[28,29] var[29,32] name[33,34] =[34,35] !/~[35,36] name[36,37] ;[37,38] name[38,39] ([39,40] )[40,41] ;[41,42] return[42,48] name[49,50] }[50,51] )[51,52] ;[52,53] name[53,58] num[59,60] ;[60,61] var[61,64] name[65,66] =[66,67] num[67,68] }[68,69] name[69,72] name[73,74] ,[74,75] name[75,76] =[76,77] name[77,78] ([78,79] function[79,87] ([87,88] name[88,89] )[89,90] {[90,91] name[91,92] =[92,93] name[93,94] }[94,95] ,[95,96] function[96,104] ([104,105] )[105,106] {[106,107] name[107,108] .[108,109] name[109,113] ([113,114] )[114,115] }[115,116] )[116,117] ;[117,118] name[118,119] .[119,120] name[120,124] ([124,125] )[125,126] ;[126,127] name[127,134] .[134,135] name[135,138] ([138,139] name[139,140] ([140,141] )[141,142] )[142,143] end=143
```

## parses: tree

```
Program[0,143] sourceType="module"
  body[0]: FunctionDeclaration[0,69] generator
    id: Identifier[9,10] name="o"
    params[0]: Identifier[11,12] name="g"
    params[1]: Identifier[13,14] name="a"
    body: BlockStatement[15,69]
      body[0]: ExpressionStatement[16,53]
        expression: CallExpression[16,52]
          callee: Identifier[16,17] name="g"
          arguments: FunctionExpression[18,51]
            body: BlockStatement[28,51]
              body[0]: VariableDeclaration[29,38] kind="var"
                declarations: VariableDeclarator[33,37]
                  id: Identifier[33,34] name="n"
                  init: UnaryExpression[35,37] prefix operator="!"
                    argument: Identifier[36,37] name="r"
              body[1]: ExpressionStatement[38,42]
                expression: CallExpression[38,41]
                  callee: Identifier[38,39] name="a"
              body[2]: ReturnStatement[42,50]
                argument: Identifier[49,50] name="n"
      body[1]: ExpressionStatement[53,61]
        expression: YieldExpression[53,60]
          argument: Literal[59,60] value=0 raw="0"
      body[2]: VariableDeclaration[61,68] kind="var"
        declarations: VariableDeclarator[65,68]
          id: Identifier[65,66] name="r"
          init: Literal[67,68] value=1 raw="1"
  body[1]: VariableDeclaration[69,118] kind="let"
    declarations[0]: VariableDeclarator[73,74]
      id: Identifier[73,74] name="i"
    declarations[1]: VariableDeclarator[75,117]
      id: Identifier[75,76] name="t"
      init: CallExpression[77,117]
        callee: Identifier[77,78] name="o"
        arguments[0]: FunctionExpression[79,95]
          params: Identifier[88,89] name="f"
          body: BlockStatement[90,95]
            body: ExpressionStatement[91,94]
              expression: AssignmentExpression[91,94] operator="="
                left: Identifier[91,92] name="i"
                right: Identifier[93,94] name="f"
        arguments[1]: FunctionExpression[96,116]
          body: BlockStatement[106,116]
            body: ExpressionStatement[107,115]
              expression: CallExpression[107,115]
                callee: MemberExpression[107,113]
                  object: Identifier[107,108] name="t"
                  property: Identifier[109,113] name="next"
  body[2]: ExpressionStatement[118,127]
    expression: CallExpression[118,126]
      callee: MemberExpression[118,124]
        object: Identifier[118,119] name="t"
        property: Identifier[120,124] name="next"
  body[3]: ExpressionStatement[127,143]
    expression: CallExpression[127,143]
      callee: MemberExpression[127,138]
        object: Identifier[127,134] name="console"
        property: Identifier[135,138] name="log"
      arguments: CallExpression[139,142]
        callee: Identifier[139,140] name="i"
```

## prints {"mode":"beautify"}: code

```
function* o(g, a) {
  g(function () {
    var n = !r;
    a();
    return n;
  });
  yield 0;
  var r = 1;
}
let i,
t =
  o(
    function (f) {
      i = f;
    },
    function () {
      t.next();
    }
  );
t.next();
console.log(i());
```

## prints {"mode":"minify"}: code

```
function*o(g,a){g(function(){var n=!r;a();return n});yield 0;var r=1}let i,t=o(function(f){i=f},function(){t.next()});t.next();console.log(i());
```

## prints {"mode":"copy"}: code

```
function*o(g,a){g(function(){var n=!r;a();return n});yield 0;var r=1}let i,t=o(function(f){i=f},function(){t.next()});t.next();console.log(i())
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function*o(g,a){g(function(){var n=!r;return a(),n}),yield 0;var r=1}let i,t=o(function(f){i=f},function(){t.next()});t.next(),console.log(i());
```
