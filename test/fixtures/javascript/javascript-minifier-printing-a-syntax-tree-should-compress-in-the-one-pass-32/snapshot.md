## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[15,18] name[19,20] =[21,22] num[23,24] ,[24,25] name[26,27] =[28,29] name[30,31] ([31,32] )[32,33] ,[33,34] name[35,36] =[37,38] {[39,40] name[41,42] :[42,43] num[44,45] ,[45,46] name[47,48] :[48,49] [[50,51] num[51,52] ,[52,53] +/-[54,55] num[55,56] ,[56,57] !/~[58,59] num[59,60] ,[60,61] void[62,66] num[67,68] ,[68,69] typeof[70,76] num[77,78] ,[78,79] `[80,81] template[81,82] `[82,83] ][83,84] }[85,86] ,[86,87] name[88,89] =[90,91] {[92,93] [[94,95] name[95,96] ][96,97] :[97,98] num[99,100] }[101,102] ,[102,103] name[104,105] =[106,107] {[108,109] ...[110,113] name[113,114] }[115,116] ,[116,117] name[118,119] =[120,121] `[122,123] template[123,123] ${[123,125] name[125,126] }[126,127] template[127,127] `[127,128] ,[128,129] name[130,131] =[132,133] [[134,135] name[135,136] ([136,137] )[137,138] ][138,139] ;[139,140] var[141,144] name[145,146] =[147,148] [[149,150] num[150,151] ,[151,152] ([153,154] )[154,155] =>[156,158] num[159,160] ,[160,161] function[162,170] ([171,172] )[172,173] {[174,175] }[175,176] ][176,177] ;[177,178] function[179,187] name[188,189] ([189,190] )[190,191] {[192,193] }[193,194] function[195,203] name[204,208] ([208,209] )[209,210] {[211,212] }[212,213] name[214,218] ([218,219] )[219,220] ;[220,221] for[222,225] ([226,227] var[227,230] name[231,232] =[233,234] num[235,236] ;[236,237] ;[237,238] )[238,239] break[240,245] ;[245,246] var[247,250] name[251,252] =[253,254] num[255,256] ,[256,257] name[258,259] =[260,261] num[262,263] ;[263,264] return[265,271] name[272,273] }[274,275] var[276,279] name[280,283] =[284,285] num[286,287] ;[287,288] function[289,297] name[298,309] ([309,310] )[310,311] {[312,313] }[313,314] end=314
```

## parses: tree

```
Program[0,314] sourceType="module"
  body[0]: FunctionDeclaration[0,275]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,275]
      body[0]: VariableDeclaration[15,140] kind="var"
        declarations[0]: VariableDeclarator[19,24]
          id: Identifier[19,20] name="x"
          init: Literal[23,24] value=1 raw="1"
        declarations[1]: VariableDeclarator[26,33]
          id: Identifier[26,27] name="y"
          init: CallExpression[30,33]
            callee: Identifier[30,31] name="g"
        declarations[2]: VariableDeclarator[35,86]
          id: Identifier[35,36] name="z"
          init: ObjectExpression[39,86]
            properties[0]: Property[41,45] kind="init"
              key: Identifier[41,42] name="a"
              value: Literal[44,45] value=1 raw="1"
            properties[1]: Property[47,84] kind="init"
              key: Identifier[47,48] name="b"
              value: ArrayExpression[50,84]
                elements[0]: Literal[51,52] value=2 raw="2"
                elements[1]: UnaryExpression[54,56] prefix operator="-"
                  argument: Literal[55,56] value=3 raw="3"
                elements[2]: UnaryExpression[58,60] prefix operator="!"
                  argument: Literal[59,60] value=0 raw="0"
                elements[3]: UnaryExpression[62,68] prefix operator="void"
                  argument: Literal[67,68] value=0 raw="0"
                elements[4]: UnaryExpression[70,78] prefix operator="typeof"
                  argument: Literal[77,78] value=1 raw="1"
                elements[5]: TemplateLiteral[80,83]
                  quasis: TemplateElement[81,82] value={"raw":"t","cooked":"t"} tail
        declarations[3]: VariableDeclarator[88,102]
          id: Identifier[88,89] name="k"
          init: ObjectExpression[92,102]
            properties: Property[94,100] computed kind="init"
              key: Identifier[95,96] name="q"
              value: Literal[99,100] value=1 raw="1"
        declarations[4]: VariableDeclarator[104,116]
          id: Identifier[104,105] name="s"
          init: ObjectExpression[108,116]
            properties: SpreadElement[110,114]
              argument: Identifier[113,114] name="o"
        declarations[5]: VariableDeclarator[118,128]
          id: Identifier[118,119] name="t"
          init: TemplateLiteral[122,128]
            quasis[0]: TemplateElement[123,123] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[127,127] value={"raw":"","cooked":""} tail
            expressions: Identifier[125,126] name="a"
        declarations[6]: VariableDeclarator[130,139]
          id: Identifier[130,131] name="p"
          init: ArrayExpression[134,139]
            elements: CallExpression[135,138]
              callee: Identifier[135,136] name="g"
      body[1]: VariableDeclaration[141,178] kind="var"
        declarations: VariableDeclarator[145,177]
          id: Identifier[145,146] name="w"
          init: ArrayExpression[149,177]
            elements[0]: Literal[150,151] value=1 raw="1"
            elements[1]: ArrowFunctionExpression[153,160] expression
              body: Literal[159,160] value=2 raw="2"
            elements[2]: FunctionExpression[162,176]
              body: BlockStatement[174,176]
      body[2]: FunctionDeclaration[179,194]
        id: Identifier[188,189] name="h"
        body: BlockStatement[192,194]
      body[3]: FunctionDeclaration[195,213]
        id: Identifier[204,208] name="used"
        body: BlockStatement[211,213]
      body[4]: ExpressionStatement[214,221]
        expression: CallExpression[214,220]
          callee: Identifier[214,218] name="used"
      body[5]: ForStatement[222,246]
        init: VariableDeclaration[227,236] kind="var"
          declarations: VariableDeclarator[231,236]
            id: Identifier[231,232] name="i"
            init: Literal[235,236] value=0 raw="0"
        body: BreakStatement[240,246]
      body[6]: VariableDeclaration[247,264] kind="var"
        declarations[0]: VariableDeclarator[251,256]
          id: Identifier[251,252] name="v"
          init: Literal[255,256] value=1 raw="1"
        declarations[1]: VariableDeclarator[258,263]
          id: Identifier[258,259] name="u"
          init: Literal[262,263] value=2 raw="2"
      body[7]: ReturnStatement[265,273]
        argument: Identifier[272,273] name="a"
  body[1]: VariableDeclaration[276,288] kind="var"
    declarations: VariableDeclarator[280,287]
      id: Identifier[280,283] name="top"
      init: Literal[286,287] value=1 raw="1"
  body[2]: FunctionDeclaration[289,314]
    id: Identifier[298,309] name="topFunction"
    body: BlockStatement[312,314]
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var x = 1,
  y = g(),
  z = { a: 1, b: [2, -3, !0, void 0, typeof 1, `t`] },
  k = { [q]: 1 },
  s = { ...o },
  t = `${a}`,
  p = [g()];
  var w = [1, () => 2, function () {}];
  function h() {}
  function used() {}
  used();
  for (var i = 0; ;) break;
  var v = 1, u = 2;
  return a;
}
var top = 1;
function topFunction() {}
```

## prints {"mode":"minify"}: code

```
function f(a){var x=1,y=g(),z={a:1,b:[2,-3,!0,void 0,typeof 1,`t`]},k={[q]:1},s={...o},t=`${a}`,p=[g()];var w=[1,()=>2,function(){}];function h(){}function used(){}used();for(var i=0;;)break;var v=1,u=2;return a}var top=1;function topFunction(){}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n){g(),q,{...o},`${n}`,g();var t=0;return n}var top=1;function topFunction(){}
```

## prints {"mode":"copy"}: code

```
function f(a){ var x = 1, y = g(), z = { a: 1, b: [2, -3, !0, void 0, typeof 1, `t`] }, k = { [q]: 1 }, s = { ...o }, t = `${a}`, p = [g()]; var w = [1, () => 2, function () {}]; function h() {} function used() {} used(); for (var i = 0;;) break; var v = 1, u = 2; return a } var top = 1; function topFunction() {}
```
