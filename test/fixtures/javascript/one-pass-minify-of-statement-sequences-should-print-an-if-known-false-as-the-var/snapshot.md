## tokenizes: tokens

```
if[0,2] ([2,3] num[3,4] )[4,5] {[5,6] name[6,9] name[10,13] =[13,14] num[14,15] ;[15,16] const[16,21] name[22,25] =[25,26] num[26,28] ;[28,29] class[29,34] name[35,38] {[38,39] }[39,40] var[40,43] name[44,47] ;[47,48] ([48,49] ([49,50] )[50,51] =>[51,53] {[53,54] var[54,57] name[58,59] }[59,60] )[60,61] ([61,62] )[62,63] }[63,64] function[64,72] name[73,74] ([74,75] )[75,76] {[76,77] if[77,79] ([79,80] num[80,81] )[81,82] {[82,83] var[83,86] name[87,88] =[88,89] name[89,90] ([90,91] )[91,92] ,[92,93] {[93,94] name[94,95] ,[95,96] name[96,97] :[97,98] [[98,99] ,[99,100] name[100,101] =[101,102] name[102,103] ([103,104] )[104,105] ][105,106] ,[106,107] ...[107,110] name[110,111] }[111,112] =[112,113] name[113,114] ([114,115] )[115,116] ;[116,117] for[117,120] ([120,121] var[121,124] name[125,126] in[127,129] name[130,131] ([131,132] )[132,133] )[133,134] ;[134,135] var[135,138] name[139,140] }[140,141] return[141,147] [[147,148] typeof[148,154] name[155,156] ,[156,157] name[157,158] ,[158,159] name[159,160] ,[160,161] name[161,162] ,[162,163] name[163,164] ][164,165] .[165,166] name[166,170] ([170,171] )[171,172] }[172,173] if[173,175] ([175,176] num[176,177] )[177,178] {[178,179] function[179,187] name[188,189] ([189,190] )[190,191] {[191,192] }[192,193] var[193,196] name[197,198] }[198,199] if[199,201] ([201,202] num[202,203] )[203,204] name[204,211] .[211,212] name[212,215] ([215,216] typeof[216,222] name[223,224] )[224,225] ;[225,226] else[226,230] var[231,234] name[235,236] ;[236,237] function[237,245] name[246,247] ([247,248] )[248,249] {[249,250] if[250,252] ([252,253] num[253,254] )[254,255] {[255,256] var[256,259] name[260,264] }[264,265] if[265,267] ([267,268] num[268,269] )[269,270] {[270,271] var[271,274] name[275,279] ,[279,280] name[280,284] }[284,285] return[285,291] name[292,296] }[296,297] name[297,304] .[304,305] name[305,308] ([308,309] typeof[309,315] name[316,319] ,[319,320] name[320,321] ([321,322] )[322,323] ,[323,324] typeof[324,330] name[331,332] ,[332,333] name[333,334] ([334,335] )[335,336] )[336,337] end=337
```

## parses: tree

```
Program[0,337] sourceType="module"
  body[0]: IfStatement[0,64]
    test: Literal[3,4] value=0 raw="0"
    consequent: BlockStatement[5,64]
      body[0]: VariableDeclaration[6,16] kind="let"
        declarations: VariableDeclarator[10,15]
          id: Identifier[10,13] name="foo"
          init: Literal[14,15] value=6 raw="6"
      body[1]: VariableDeclaration[16,29] kind="const"
        declarations: VariableDeclarator[22,28]
          id: Identifier[22,25] name="bar"
          init: Literal[26,28] value=12 raw="12"
      body[2]: ClassDeclaration[29,40]
        id: Identifier[35,38] name="Baz"
        body: ClassBody[38,40]
      body[3]: VariableDeclaration[40,48] kind="var"
        declarations: VariableDeclarator[44,47]
          id: Identifier[44,47] name="qux"
      body[4]: ExpressionStatement[48,63]
        expression: CallExpression[48,63]
          callee: ArrowFunctionExpression[49,60]
            body: BlockStatement[53,60]
              body: VariableDeclaration[54,59] kind="var"
                declarations: VariableDeclarator[58,59]
                  id: Identifier[58,59] name="z"
  body[1]: FunctionDeclaration[64,173]
    id: Identifier[73,74] name="f"
    body: BlockStatement[76,173]
      body[0]: IfStatement[77,141]
        test: Literal[80,81] value=0 raw="0"
        consequent: BlockStatement[82,141]
          body[0]: VariableDeclaration[83,117] kind="var"
            declarations[0]: VariableDeclarator[87,92]
              id: Identifier[87,88] name="a"
              init: CallExpression[89,92]
                callee: Identifier[89,90] name="g"
            declarations[1]: VariableDeclarator[93,116]
              id: ObjectPattern[93,112]
                properties[0]: Property[94,95] shorthand kind="init"
                  key: Identifier[94,95] name="b"
                  value: Identifier[94,95] name="b"
                properties[1]: Property[96,106] kind="init"
                  key: Identifier[96,97] name="c"
                  value: ArrayPattern[98,106]
                    elements[0]: null
                    elements[1]: AssignmentPattern[100,105]
                      left: Identifier[100,101] name="d"
                      right: CallExpression[102,105]
                        callee: Identifier[102,103] name="g"
                properties[2]: RestElement[107,111]
                  argument: Identifier[110,111] name="e"
              init: CallExpression[113,116]
                callee: Identifier[113,114] name="g"
          body[1]: ForInStatement[117,135]
            left: VariableDeclaration[121,126] kind="var"
              declarations: VariableDeclarator[125,126]
                id: Identifier[125,126] name="i"
            right: CallExpression[130,133]
              callee: Identifier[130,131] name="g"
            body: EmptyStatement[134,135]
          body[2]: VariableDeclaration[135,140] kind="var"
            declarations: VariableDeclarator[139,140]
              id: Identifier[139,140] name="a"
      body[1]: ReturnStatement[141,172]
        argument: CallExpression[147,172]
          callee: MemberExpression[147,170]
            object: ArrayExpression[147,165]
              elements[0]: UnaryExpression[148,156] prefix operator="typeof"
                argument: Identifier[155,156] name="a"
              elements[1]: Identifier[157,158] name="b"
              elements[2]: Identifier[159,160] name="d"
              elements[3]: Identifier[161,162] name="e"
              elements[4]: Identifier[163,164] name="i"
            property: Identifier[166,170] name="join"
  body[2]: IfStatement[173,199]
    test: Literal[176,177] value=0 raw="0"
    consequent: BlockStatement[178,199]
      body[0]: FunctionDeclaration[179,193]
        id: Identifier[188,189] name="h"
        body: BlockStatement[191,193]
      body[1]: VariableDeclaration[193,198] kind="var"
        declarations: VariableDeclarator[197,198]
          id: Identifier[197,198] name="j"
  body[3]: IfStatement[199,237]
    test: Literal[202,203] value=1 raw="1"
    consequent: ExpressionStatement[204,226]
      expression: CallExpression[204,225]
        callee: MemberExpression[204,215]
          object: Identifier[204,211] name="console"
          property: Identifier[212,215] name="log"
        arguments: UnaryExpression[216,224] prefix operator="typeof"
          argument: Identifier[223,224] name="j"
    alternate: VariableDeclaration[231,237] kind="var"
      declarations: VariableDeclarator[235,236]
        id: Identifier[235,236] name="k"
  body[4]: FunctionDeclaration[237,297]
    id: Identifier[246,247] name="u"
    body: BlockStatement[249,297]
      body[0]: IfStatement[250,265]
        test: Literal[253,254] value=0 raw="0"
        consequent: BlockStatement[255,265]
          body: VariableDeclaration[256,264] kind="var"
            declarations: VariableDeclarator[260,264]
              id: Identifier[260,264] name="gone"
      body[1]: IfStatement[265,285]
        test: Literal[268,269] value=0 raw="0"
        consequent: BlockStatement[270,285]
          body: VariableDeclaration[271,284] kind="var"
            declarations[0]: VariableDeclarator[275,279]
              id: Identifier[275,279] name="dead"
            declarations[1]: VariableDeclarator[280,284]
              id: Identifier[280,284] name="read"
      body[2]: ReturnStatement[285,296]
        argument: Identifier[292,296] name="read"
  body[5]: ExpressionStatement[297,337]
    expression: CallExpression[297,337]
      callee: MemberExpression[297,308]
        object: Identifier[297,304] name="console"
        property: Identifier[305,308] name="log"
      arguments[0]: UnaryExpression[309,319] prefix operator="typeof"
        argument: Identifier[316,319] name="qux"
      arguments[1]: CallExpression[320,323]
        callee: Identifier[320,321] name="f"
      arguments[2]: UnaryExpression[324,332] prefix operator="typeof"
        argument: Identifier[331,332] name="k"
      arguments[3]: CallExpression[333,336]
        callee: Identifier[333,334] name="u"
```

## prints {"mode":"beautify"}: code

```
if (0) {
  let foo = 6;
  const bar = 12;
  class Baz {}
  var qux;
  (
    () => {
      var z;
    }
  )();
}
function f() {
  if (0) {
    var a = g(), { b, c: [, d = g()], ...e } = g();
    for (var i in g()) ;
    var a;
  }
  return [typeof a, b, d, e, i].join();
}
if (0) {
  function h() {}
  var j;
}
if (1) console.log(typeof j); else var k;
function u() {
  if (0) {
    var gone;
  }
  if (0) {
    var dead, read;
  }
  return read;
}
console.log(typeof qux, f(), typeof k, u());
```

## prints {"mode":"minify"}: code

```
if(0){let foo=6;const bar=12;class Baz{}var qux;(()=>{var z})()}function f(){if(0){var a=g(),{b,c:[,d=g()],...e}=g();for(var i in g());var a}return[typeof a,b,d,e,i].join()}if(0){function h(){}var j}if(1)console.log(typeof j);else var k;function u(){if(0){var gone}if(0){var dead,read}return read}console.log(typeof qux,f(),typeof k,u());
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
var qux;function f(){var o,a,e,f,r;return[typeof o,a,e,f,r].join()}var h,j;console.log(typeof j);var k;function u(){}console.log(typeof qux,f(),typeof k,u());
```

## prints {"mode":"copy"}: code

```
if(0){let foo=6;const bar=12;class Baz{}var qux;(()=>{var z})()}function f(){if(0){var a=g(),{b,c:[,d=g()],...e}=g();for(var i in g());var a}return[typeof a,b,d,e,i].join()}if(0){function h(){}var j}if(1)console.log(typeof j);else var k;function u(){if(0){var gone}if(0){var dead,read}return read}console.log(typeof qux,f(),typeof k,u())
```
