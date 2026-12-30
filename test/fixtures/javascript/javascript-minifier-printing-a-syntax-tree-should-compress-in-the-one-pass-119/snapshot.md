## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[15,18] name[19,20] =[21,22] name[23,24] ([24,25] )[25,26] ;[26,27] name[28,29] ([29,30] ...[30,33] name[33,34] ,[34,35] name[36,37] )[37,38] ;[38,39] var[40,43] name[44,45] =[46,47] name[48,49] ([49,50] )[50,51] ;[51,52] name[53,54] ([54,55] {[55,56] name[57,58] ,[58,59] name[60,61] }[62,63] )[63,64] ;[64,65] var[66,69] name[70,71] =[72,73] name[74,75] ([75,76] )[76,77] ;[77,78] name[79,80] ([80,81] {[81,82] [[83,84] name[84,85] ][85,86] :[86,87] num[88,89] ,[89,90] name[91,92] }[93,94] )[94,95] ;[95,96] var[97,100] name[101,102] =[103,104] name[105,106] ([106,107] )[107,108] ;[108,109] name[110,111] ([111,112] {[112,113] name[114,117] name[118,119] ([119,120] )[120,121] {[121,122] }[122,123] ,[123,124] name[125,126] :[126,127] name[128,129] }[130,131] )[131,132] ;[132,133] var[134,137] name[138,139] =[140,141] name[142,143] ([143,144] )[144,145] ;[145,146] name[147,148] ([148,149] `[149,150] template[150,150] ${[150,152] name[152,153] }[153,154] template[154,154] ${[154,156] name[156,157] }[157,158] template[158,158] `[158,159] )[159,160] ;[160,161] var[162,165] name[166,167] =[168,169] name[170,171] ([171,172] )[172,173] ;[173,174] name[175,176] ([176,177] name[177,178] ?.[178,180] [[180,181] name[181,182] ][182,183] )[183,184] ;[184,185] var[186,189] name[190,191] =[192,193] ([194,195] name[195,196] =[197,198] name[199,200] )[200,201] ([201,202] )[202,203] ;[203,204] name[205,206] ([206,207] name[207,208] )[208,209] ;[209,210] var[211,214] name[215,216] =[217,218] ([219,220] name[220,221] ++/--[221,223] ,[223,224] name[225,226] ([226,227] )[227,228] )[228,229] ;[229,230] name[231,232] ([232,233] name[233,234] )[234,235] ;[235,236] var[237,240] name[241,242] =[243,244] name[245,246] ([246,247] )[247,248] ;[248,249] name[250,251] ([251,252] name[252,253] ,[253,254] name[255,256] )[256,257] ;[257,258] name[259,260] =[261,262] num[263,264] }[265,266] function[267,275] name[276,277] ([277,278] )[278,279] {[279,280] var[281,284] name[285,286] =[287,288] name[289,290] ([290,291] )[291,292] ;[292,293] name[294,295] ([295,296] name[296,297] )[297,298] ;[298,299] name[300,304] ([304,305] string[305,307|306,306]="" )[307,308] }[309,310] function[311,319] name[320,321] ([321,322] )[322,323] {[323,324] name[325,326] =[327,328] name[329,330] ([330,331] )[331,332] ;[332,333] name[334,335] ([335,336] name[336,337] )[337,338] }[339,340] end=340
```

## parses: tree

```
Program[0,340] sourceType="module"
  body[0]: FunctionDeclaration[0,266]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="p"
    body: BlockStatement[13,266]
      body[0]: VariableDeclaration[15,27] kind="var"
        declarations: VariableDeclarator[19,26]
          id: Identifier[19,20] name="a"
          init: CallExpression[23,26]
            callee: Identifier[23,24] name="g"
      body[1]: ExpressionStatement[28,39]
        expression: CallExpression[28,38]
          callee: Identifier[28,29] name="h"
          arguments[0]: SpreadElement[30,34]
            argument: Identifier[33,34] name="p"
          arguments[1]: Identifier[36,37] name="a"
      body[2]: VariableDeclaration[40,52] kind="var"
        declarations: VariableDeclarator[44,51]
          id: Identifier[44,45] name="b"
          init: CallExpression[48,51]
            callee: Identifier[48,49] name="g"
      body[3]: ExpressionStatement[53,65]
        expression: CallExpression[53,64]
          callee: Identifier[53,54] name="h"
          arguments: ObjectExpression[55,63]
            properties[0]: Property[57,58] shorthand kind="init"
              key: Identifier[57,58] name="p"
              value: Identifier[57,58] name="p"
            properties[1]: Property[60,61] shorthand kind="init"
              key: Identifier[60,61] name="b"
              value: Identifier[60,61] name="b"
      body[4]: VariableDeclaration[66,78] kind="var"
        declarations: VariableDeclarator[70,77]
          id: Identifier[70,71] name="c"
          init: CallExpression[74,77]
            callee: Identifier[74,75] name="g"
      body[5]: ExpressionStatement[79,96]
        expression: CallExpression[79,95]
          callee: Identifier[79,80] name="h"
          arguments: ObjectExpression[81,94]
            properties[0]: Property[83,89] computed kind="init"
              key: Identifier[84,85] name="p"
              value: Literal[88,89] value=1 raw="1"
            properties[1]: Property[91,92] shorthand kind="init"
              key: Identifier[91,92] name="c"
              value: Identifier[91,92] name="c"
      body[6]: VariableDeclaration[97,109] kind="var"
        declarations: VariableDeclarator[101,108]
          id: Identifier[101,102] name="d"
          init: CallExpression[105,108]
            callee: Identifier[105,106] name="g"
      body[7]: ExpressionStatement[110,133]
        expression: CallExpression[110,132]
          callee: Identifier[110,111] name="h"
          arguments: ObjectExpression[112,131]
            properties[0]: Property[114,123] kind="get"
              key: Identifier[118,119] name="x"
              value: FunctionExpression[119,123]
                body: BlockStatement[121,123]
            properties[1]: Property[125,129] kind="init"
              key: Identifier[125,126] name="y"
              value: Identifier[128,129] name="d"
      body[8]: VariableDeclaration[134,146] kind="var"
        declarations: VariableDeclarator[138,145]
          id: Identifier[138,139] name="e"
          init: CallExpression[142,145]
            callee: Identifier[142,143] name="g"
      body[9]: ExpressionStatement[147,161]
        expression: CallExpression[147,160]
          callee: Identifier[147,148] name="h"
          arguments: TemplateLiteral[149,159]
            quasis[0]: TemplateElement[150,150] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[154,154] value={"raw":"","cooked":""}
            quasis[2]: TemplateElement[158,158] value={"raw":"","cooked":""} tail
            expressions[0]: Identifier[152,153] name="p"
            expressions[1]: Identifier[156,157] name="e"
      body[10]: VariableDeclaration[162,174] kind="var"
        declarations: VariableDeclarator[166,173]
          id: Identifier[166,167] name="m"
          init: CallExpression[170,173]
            callee: Identifier[170,171] name="g"
      body[11]: ExpressionStatement[175,185]
        expression: CallExpression[175,184]
          callee: Identifier[175,176] name="h"
          arguments: ChainExpression[177,183]
            expression: MemberExpression[177,183] computed optional
              object: Identifier[177,178] name="p"
              property: Identifier[181,182] name="m"
      body[12]: VariableDeclaration[186,204] kind="var"
        declarations: VariableDeclarator[190,203]
          id: Identifier[190,191] name="n"
          init: CallExpression[194,203]
            callee: AssignmentExpression[195,200] operator="="
              left: Identifier[195,196] name="h"
              right: Identifier[199,200] name="g"
      body[13]: ExpressionStatement[205,210]
        expression: CallExpression[205,209]
          callee: Identifier[205,206] name="h"
          arguments: Identifier[207,208] name="n"
      body[14]: VariableDeclaration[211,230] kind="var"
        declarations: VariableDeclarator[215,229]
          id: Identifier[215,216] name="q"
          init: SequenceExpression[220,228]
            expressions[0]: UpdateExpression[220,223] operator="++"
              argument: Identifier[220,221] name="h"
            expressions[1]: CallExpression[225,228]
              callee: Identifier[225,226] name="g"
      body[15]: ExpressionStatement[231,236]
        expression: CallExpression[231,235]
          callee: Identifier[231,232] name="h"
          arguments: Identifier[233,234] name="q"
      body[16]: VariableDeclaration[237,249] kind="var"
        declarations: VariableDeclarator[241,248]
          id: Identifier[241,242] name="r"
          init: CallExpression[245,248]
            callee: Identifier[245,246] name="g"
      body[17]: ExpressionStatement[250,258]
        expression: CallExpression[250,257]
          callee: Identifier[250,251] name="h"
          arguments[0]: Identifier[252,253] name="p"
          arguments[1]: Identifier[255,256] name="r"
      body[18]: ExpressionStatement[259,264]
        expression: AssignmentExpression[259,264] operator="="
          left: Identifier[259,260] name="p"
          right: Literal[263,264] value=1 raw="1"
  body[1]: FunctionDeclaration[267,310]
    id: Identifier[276,277] name="k"
    body: BlockStatement[279,310]
      body[0]: VariableDeclaration[281,293] kind="var"
        declarations: VariableDeclarator[285,292]
          id: Identifier[285,286] name="a"
          init: CallExpression[289,292]
            callee: Identifier[289,290] name="g"
      body[1]: ExpressionStatement[294,299]
        expression: CallExpression[294,298]
          callee: Identifier[294,295] name="h"
          arguments: Identifier[296,297] name="a"
      body[2]: ExpressionStatement[300,308]
        expression: CallExpression[300,308]
          callee: Identifier[300,304] name="eval"
          arguments: Literal[305,307] raw="\"\""
  body[2]: FunctionDeclaration[311,340]
    id: Identifier[320,321] name="l"
    body: BlockStatement[323,340]
      body[0]: ExpressionStatement[325,333]
        expression: AssignmentExpression[325,332] operator="="
          left: Identifier[325,326] name="x"
          right: CallExpression[329,332]
            callee: Identifier[329,330] name="g"
      body[1]: ExpressionStatement[334,338]
        expression: CallExpression[334,338]
          callee: Identifier[334,335] name="h"
          arguments: Identifier[336,337] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(p) {
  var a = g();
  h(...p, a);
  var b = g();
  h({ p: p, b: b });
  var c = g();
  h({ [p]: 1, c: c });
  var d = g();
  h({ get x() {}, y: d });
  var e = g();
  h(`${p}${e}`);
  var m = g();
  h(p?.[m]);
  var n = (h = g)();
  h(n);
  var q = (h++, g());
  h(q);
  var r = g();
  h(p, r);
  p = 1;
}
function k() {
  var a = g();
  h(a);
  eval("");
}
function l() {
  x = g();
  h(x);
}
```

## prints {"mode":"minify"}: code

```
function f(p){var a=g();h(...p,a);var b=g();h({p:p,b:b});var c=g();h({[p]:1,c:c});var d=g();h({get x(){},y:d});var e=g();h(`${p}${e}`);var m=g();h(p?.[m]);var n=(h=g)();h(n);var q=(h++,g());h(q);var r=g();h(p,r);p=1}function k(){var a=g();h(a);eval("")}function l(){x=g();h(x)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a){var r=g();h(...a,r);var v=g();h({p:a,b:v});var n=g();h({[a]:1,c:n});var p=g();h({get x(){},y:p});var c=g();h(`${a}${c}`);var e=g();h(a?.[e]);var f=(h=g)();h(f);var t=(h++,g());h(t);var i=g();h(a,i)}function k(){var a=g();h(a),eval("")}function l(){x=g(),h(x)}
```

## prints {"mode":"copy"}: code

```
function f(p){ var a = g(); h(...p, a); var b = g(); h({ p, b }); var c = g(); h({ [p]: 1, c }); var d = g(); h({ get x(){}, y: d }); var e = g(); h(`${p}${e}`); var m = g(); h(p?.[m]); var n = (h = g)(); h(n); var q = (h++, g()); h(q); var r = g(); h(p, r); p = 1 } function k(){ var a = g(); h(a); eval("") } function l(){ x = g(); h(x) }
```
