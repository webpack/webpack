## tokenizes: tokens

```
([0,1] [[1,2] name[2,3] ][3,4] )[4,5] ;[5,6] ([6,7] [[7,8] name[8,11] ([11,12] )[12,13] ][13,14] )[14,15] ;[15,16] [[16,17] num[17,18] ,[18,19] ...[19,22] name[22,23] ,[23,24] name[24,25] ][25,26] ;[26,27] ([27,28] {[28,29] name[29,30] :[30,31] name[31,34] ([34,35] )[35,36] }[36,37] )[37,38] ;[38,39] ([39,40] {[40,41] name[41,44] :[44,45] {[45,46] name[46,49] :[49,50] name[50,53] ([53,54] )[54,55] }[55,56] }[56,57] )[57,58] ;[58,59] ([59,60] {[60,61] [[61,62] name[62,65] ([65,66] )[66,67] ][67,68] :[68,69] name[69,72] ([72,73] )[73,74] }[74,75] )[75,76] ;[76,77] ([77,78] {[78,79] name[79,80] :[80,81] num[81,82] ,[82,83] name[83,84] :[84,85] name[85,86] ([86,87] )[87,88] ,[88,89] name[89,90] :[90,91] name[91,92] ([92,93] )[93,94] }[94,95] )[95,96] ;[96,97] name[97,98] =[98,99] [[99,100] name[100,101] ([101,102] )[102,103] ,[103,104] name[104,105] ([105,106] )[106,107] ][107,108] ;[108,109] ([109,110] {[110,111] name[111,112] ([112,113] )[113,114] {[114,115] }[115,116] ,[116,117] name[117,118] :[118,119] name[119,120] ([120,121] )[121,122] }[122,123] )[123,124] ;[124,125] ([125,126] {[126,127] name[127,130] name[131,132] ([132,133] )[133,134] {[134,135] }[135,136] ,[136,137] name[137,138] :[138,139] name[139,140] ([140,141] )[141,142] }[142,143] )[143,144] ;[144,145] [[145,146] ,[146,147] name[147,148] ([148,149] )[149,150] ,[150,151] ,[151,152] name[152,153] ([153,154] )[154,155] ][155,156] ;[156,157] ([157,158] {[158,159] name[159,160] }[160,161] )[161,162] ;[162,163] name[163,164] =[164,165] ([165,166] {[166,167] name[167,168] :[168,169] name[169,170] ([170,171] )[171,172] }[172,173] ,[173,174] num[174,175] )[175,176] ;[176,177] ([177,178] {[178,179] name[179,180] :[180,181] function[181,189] ([189,190] )[190,191] {[191,192] }[192,193] ([193,194] )[194,195] }[195,196] .[196,197] name[197,198] )[198,199] end=199
```

## parses: tree

```
Program[0,199] sourceType="module"
  body[0]: ExpressionStatement[0,6]
    expression: ArrayExpression[1,4]
      elements: Identifier[2,3] name="a"
  body[1]: ExpressionStatement[6,16]
    expression: ArrayExpression[7,14]
      elements: CallExpression[8,13]
        callee: Identifier[8,11] name="foo"
  body[2]: ExpressionStatement[16,27]
    expression: ArrayExpression[16,26]
      elements[0]: Literal[17,18] value=4 raw="4"
      elements[1]: SpreadElement[19,23]
        argument: Identifier[22,23] name="c"
      elements[2]: Identifier[24,25] name="a"
  body[3]: ExpressionStatement[27,39]
    expression: ObjectExpression[28,37]
      properties: Property[29,36] kind="init"
        key: Identifier[29,30] name="a"
        value: CallExpression[31,36]
          callee: Identifier[31,34] name="foo"
  body[4]: ExpressionStatement[39,59]
    expression: ObjectExpression[40,57]
      properties: Property[41,56] kind="init"
        key: Identifier[41,44] name="foo"
        value: ObjectExpression[45,56]
          properties: Property[46,55] kind="init"
            key: Identifier[46,49] name="foo"
            value: CallExpression[50,55]
              callee: Identifier[50,53] name="foo"
  body[5]: ExpressionStatement[59,77]
    expression: ObjectExpression[60,75]
      properties: Property[61,74] computed kind="init"
        key: CallExpression[62,67]
          callee: Identifier[62,65] name="bar"
        value: CallExpression[69,74]
          callee: Identifier[69,72] name="foo"
  body[6]: ExpressionStatement[77,97]
    expression: ObjectExpression[78,95]
      properties[0]: Property[79,82] kind="init"
        key: Identifier[79,80] name="a"
        value: Literal[81,82] value=1 raw="1"
      properties[1]: Property[83,88] kind="init"
        key: Identifier[83,84] name="b"
        value: CallExpression[85,88]
          callee: Identifier[85,86] name="g"
      properties[2]: Property[89,94] kind="init"
        key: Identifier[89,90] name="c"
        value: CallExpression[91,94]
          callee: Identifier[91,92] name="h"
  body[7]: ExpressionStatement[97,109]
    expression: AssignmentExpression[97,108] operator="="
      left: Identifier[97,98] name="x"
      right: ArrayExpression[99,108]
        elements[0]: CallExpression[100,103]
          callee: Identifier[100,101] name="a"
        elements[1]: CallExpression[104,107]
          callee: Identifier[104,105] name="b"
  body[8]: ExpressionStatement[109,125]
    expression: ObjectExpression[110,123]
      properties[0]: Property[111,116] method kind="init"
        key: Identifier[111,112] name="a"
        value: FunctionExpression[112,116]
          body: BlockStatement[114,116]
      properties[1]: Property[117,122] kind="init"
        key: Identifier[117,118] name="b"
        value: CallExpression[119,122]
          callee: Identifier[119,120] name="g"
  body[9]: ExpressionStatement[125,145]
    expression: ObjectExpression[126,143]
      properties[0]: Property[127,136] kind="get"
        key: Identifier[131,132] name="a"
        value: FunctionExpression[132,136]
          body: BlockStatement[134,136]
      properties[1]: Property[137,142] kind="init"
        key: Identifier[137,138] name="b"
        value: CallExpression[139,142]
          callee: Identifier[139,140] name="g"
  body[10]: ExpressionStatement[145,157]
    expression: ArrayExpression[145,156]
      elements[0]: null
      elements[1]: CallExpression[147,150]
        callee: Identifier[147,148] name="a"
      elements[2]: null
      elements[3]: CallExpression[152,155]
        callee: Identifier[152,153] name="b"
  body[11]: ExpressionStatement[157,163]
    expression: ObjectExpression[158,161]
      properties: Property[159,160] shorthand kind="init"
        key: Identifier[159,160] name="b"
        value: Identifier[159,160] name="b"
  body[12]: ExpressionStatement[163,177]
    expression: AssignmentExpression[163,176] operator="="
      left: Identifier[163,164] name="x"
      right: SequenceExpression[166,175]
        expressions[0]: ObjectExpression[166,173]
          properties: Property[167,172] kind="init"
            key: Identifier[167,168] name="a"
            value: CallExpression[169,172]
              callee: Identifier[169,170] name="f"
        expressions[1]: Literal[174,175] value=1 raw="1"
  body[13]: ExpressionStatement[177,199]
    expression: MemberExpression[178,198]
      object: ObjectExpression[178,196]
        properties: Property[179,195] kind="init"
          key: Identifier[179,180] name="a"
          value: CallExpression[181,195]
            callee: FunctionExpression[181,193]
              body: BlockStatement[191,193]
      property: Identifier[197,198] name="x"
```

## prints {"mode":"beautify"}: code

```
[a];
[foo()];
[4, ...c, a];
({ a: foo() });
({ foo: { foo: foo() } });
({ [bar()]: foo() });
({ a: 1, b: g(), c: h() });
x = [a(), b()];
({ a() {}, b: g() });
({ get a() {}, b: g() });
[, a(), , b()];
({ b: b });
x = ({ a: f() }, 1);
({ a: function () {}() }).x;
```

## prints {"mode":"minify"}: code

```
[a];[foo()];[4,...c,a];({a:foo()});({foo:{foo:foo()}});({[bar()]:foo()});({a:1,b:g(),c:h()});x=[a(),b()];({a(){},b:g()});({get a(){},b:g()});[,a(),,b()];({b:b});x=({a:f()},1);({a:function(){}()}).x;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
a,foo(),[...c,a],foo(),foo(),{[bar()]:foo()},g(),h(),x=[a(),b()],g(),g(),a(),b(),b,x=(f(),1);
```

## prints {"mode":"copy"}: code

```
([a]);([foo()]);[4,...c,a];({a:foo()});({foo:{foo:foo()}});({[bar()]:foo()});({a:1,b:g(),c:h()});x=[a(),b()];({a(){},b:g()});({get a(){},b:g()});[,a(),,b()];({b});x=({a:f()},1);({a:function(){}()}.x)
```
