## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] name[7,8] ([8,9] function[9,17] ([18,19] )[19,20] {[21,22] name[23,24] ([24,25] )[25,26] ;[26,27] name[28,29] ([29,30] regexp[30,35|31,34]=/[(]/ )[35,36] }[37,38] )[38,39] ;[39,40] else[41,45] name[46,47] ([47,48] )[48,49] ;[49,50] if[51,53] ([54,55] name[55,56] )[56,57] name[58,59] ([59,60] name[60,61] /[62,63] name[64,65] ,[65,66] name[67,68] ,[68,69] `[70,71] template[71,71] ${[71,73] `[73,74] template[74,75] `[75,76] }[76,77] template[77,77] `[77,78] )[78,79] ;[79,80] else[81,85] name[86,87] ([87,88] )[88,89] ;[89,90] if[91,93] ([94,95] name[95,96] )[96,97] name[98,99] ([99,100] name[100,101] .[101,102] return[102,108] /[109,110] num[111,112] ,[112,113] comment[114,121|116,119|114,116]/* name[122,123] )[123,124] ;[124,125] else[126,130] name[131,132] ([132,133] )[133,134] ;[134,135] if[136,138] ([139,140] name[140,141] )[141,142] ([143,144] function[144,152] ([153,154] )[154,155] {[156,157] name[158,159] ([159,160] `[160,161] template[161,162] `[162,163] )[163,164] ;[164,165] name[166,167] ([167,168] regexp[168,171|169,170]=/,/ )[171,172] }[173,174] )[174,175] ([175,176] )[176,177] ;[177,178] else[179,183] name[184,185] ([185,186] )[186,187] if[188,190] ([191,192] name[192,193] )[193,194] name[195,196] ([196,197] function[197,205] ([206,207] name[207,208] )[208,209] {[210,211] for[212,215] ([216,217] const[217,222] name[223,224] name[225,227] name[228,229] )[229,230] regexp[231,236|232,235]=/[(]/ .[236,237] name[237,241] ([241,242] name[242,243] )[243,244] ;[244,245] return[246,252] regexp[253,258|254,257]=/[(]/ .[258,259] name[259,263] ([263,264] name[264,265] ++/--[265,267] /[268,269] num[270,271] )[271,272] }[273,274] ,[274,275] ...[276,279] name[279,280] )[280,281] ;[281,282] else[283,287] name[288,289] ([289,290] )[290,291] end=292
```

## parses: tree

```
Program[0,292] sourceType="module"
  body[0]: IfStatement[0,50]
    test: Identifier[4,5] name="t"
    consequent: ExpressionStatement[7,40]
      expression: CallExpression[7,39]
        callee: Identifier[7,8] name="f"
        arguments: FunctionExpression[9,38]
          body: BlockStatement[21,38]
            body[0]: ExpressionStatement[23,27]
              expression: CallExpression[23,26]
                callee: Identifier[23,24] name="a"
            body[1]: ExpressionStatement[28,36]
              expression: CallExpression[28,36]
                callee: Identifier[28,29] name="b"
                arguments: Literal[30,35] raw="/[(]/"
    alternate: ExpressionStatement[46,50]
      expression: CallExpression[46,49]
        callee: Identifier[46,47] name="d"
  body[1]: IfStatement[51,90]
    test: Identifier[55,56] name="t"
    consequent: ExpressionStatement[58,80]
      expression: CallExpression[58,79]
        callee: Identifier[58,59] name="f"
        arguments[0]: BinaryExpression[60,65] operator="/"
          left: Identifier[60,61] name="a"
          right: Identifier[64,65] name="b"
        arguments[1]: Identifier[67,68] name="c"
        arguments[2]: TemplateLiteral[70,78]
          quasis[0]: TemplateElement[71,71] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[77,77] value={"raw":"","cooked":""} tail
          expressions: TemplateLiteral[73,76]
            quasis: TemplateElement[74,75] value={"raw":"(","cooked":"("} tail
    alternate: ExpressionStatement[86,90]
      expression: CallExpression[86,89]
        callee: Identifier[86,87] name="d"
  body[2]: IfStatement[91,135]
    test: Identifier[95,96] name="t"
    consequent: ExpressionStatement[98,125]
      expression: CallExpression[98,124]
        callee: Identifier[98,99] name="f"
        arguments[0]: BinaryExpression[100,112] operator="/"
          left: MemberExpression[100,108]
            object: Identifier[100,101] name="x"
            property: Identifier[102,108] name="return"
          right: Literal[111,112] value=2 raw="2"
        arguments[1]: Identifier[122,123] name="c"
    alternate: ExpressionStatement[131,135]
      expression: CallExpression[131,134]
        callee: Identifier[131,132] name="d"
  body[3]: IfStatement[136,187]
    test: Identifier[140,141] name="t"
    consequent: ExpressionStatement[143,178]
      expression: CallExpression[143,177]
        callee: FunctionExpression[144,174]
          body: BlockStatement[156,174]
            body[0]: ExpressionStatement[158,165]
              expression: CallExpression[158,164]
                callee: Identifier[158,159] name="a"
                arguments: TemplateLiteral[160,163]
                  quasis: TemplateElement[161,162] value={"raw":"(","cooked":"("} tail
            body[1]: ExpressionStatement[166,172]
              expression: CallExpression[166,172]
                callee: Identifier[166,167] name="b"
                arguments: Literal[168,171] raw="/,/"
    alternate: ExpressionStatement[184,187]
      expression: CallExpression[184,187]
        callee: Identifier[184,185] name="d"
  body[4]: IfStatement[188,291]
    test: Identifier[192,193] name="t"
    consequent: ExpressionStatement[195,282]
      expression: CallExpression[195,281]
        callee: Identifier[195,196] name="f"
        arguments[0]: FunctionExpression[197,274]
          params: Identifier[207,208] name="o"
          body: BlockStatement[210,274]
            body[0]: ForOfStatement[212,245]
              left: VariableDeclaration[217,224] kind="const"
                declarations: VariableDeclarator[223,224]
                  id: Identifier[223,224] name="k"
              right: Identifier[228,229] name="o"
              body: ExpressionStatement[231,245]
                expression: CallExpression[231,244]
                  callee: MemberExpression[231,241]
                    object: Literal[231,236] raw="/[(]/"
                    property: Identifier[237,241] name="test"
                  arguments: Identifier[242,243] name="k"
            body[1]: ReturnStatement[246,272]
              argument: CallExpression[253,272]
                callee: MemberExpression[253,263]
                  object: Literal[253,258] raw="/[(]/"
                  property: Identifier[259,263] name="test"
                arguments: BinaryExpression[264,271] operator="/"
                  left: UpdateExpression[264,267] operator="++"
                    argument: Identifier[264,265] name="o"
                  right: Literal[270,271] value=2 raw="2"
        arguments[1]: SpreadElement[276,280]
          argument: Identifier[279,280] name="o"
    alternate: ExpressionStatement[288,291]
      expression: CallExpression[288,291]
        callee: Identifier[288,289] name="d"
```

## prints {"mode":"beautify"}: code

```
if (t) f(
  function() {
    a();
    b(/[(]/);
  }
); else d();
if (t) f(a / b, c, `${`(`}`); else d();
if (t) f(x.return / 2, c); else d();
if (t) (
  function() {
    a(`(`);
    b(/,/);
  }
)(); else d();
if (t) f(
  function(o) {
    for (const k of o) /[(]/.test(k);
    return /[(]/.test(o++ / 2);
  },
  ...o
); else d();
```

## prints {"mode":"minify"}: code

```
if(t)f(function(){a();b(/[(]/)});else d();if(t)f(a/b,c,`${`(`}`);else d();if(t)f(x.return/2,c);else d();if(t)(function(){a(`(`);b(/,/)})();else d();if(t)f(function(o){for(const k of o)/[(]/.test(k);return/[(]/.test(o++/2)},...o);else d();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
t?f(function(){a(),b(/[(]/)}):d(),t?f(a/b,c,"("):d(),t?f(x.return/2,c):d(),t?(a(`(`),b(/,/)):d(),t?f(function(o){for(let k of o)/[(]/.test(k);return/[(]/.test(o++/2)},...o):d();
```

## prints {"mode":"copy"}: code

```
if (t) f(function () { a(); b(/[(]/) }); else d(); if (t) f(a / b, c, `${`(`}`); else d(); if (t) f(x.return / 2, /* ( */ c); else d(); if (t) (function () { a(`(`); b(/,/) })(); else d()
if (t) f(function (o) { for (const k of o) /[(]/.test(k); return /[(]/.test(o++ / 2) }, ...o); else d()

```
