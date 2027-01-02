## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[15,18] name[19,20] =[21,22] {[23,24] }[24,25] .[25,26] name[26,27] +/-[28,29] name[30,31] ([31,32] )[32,33] ;[33,34] var[35,38] name[39,40] =[41,42] ([43,44] class[44,49] {[49,50] }[50,51] )[51,52] .[52,53] name[53,54] ||[55,57] name[58,59] ([59,60] )[60,61] ;[61,62] var[63,66] name[67,68] =[69,70] ([71,72] function[72,80] ([80,81] )[81,82] {[82,83] }[83,84] )[84,85] ([85,86] )[86,87] ?[88,89] name[90,91] ([91,92] )[92,93] :[94,95] num[96,97] ;[97,98] var[99,102] name[103,104] =[105,106] ([107,108] function[108,116] ([116,117] )[117,118] {[118,119] }[119,120] ([120,121] )[121,122] ,[122,123] name[124,125] ([125,126] )[126,127] )[127,128] ;[128,129] var[130,133] name[134,135] =[136,137] function[138,146] ([146,147] )[147,148] {[148,149] }[149,150] `[150,151] template[151,152] ${[152,154] name[154,155] ([155,156] )[156,157] }[157,158] template[158,158] `[158,159] ;[159,160] var[161,164] name[165,166] =[167,168] {[169,170] }[170,171] .[171,172] name[172,173] ++/--[173,175] ;[175,176] var[177,180] name[181,182] =[183,184] ++/--[185,187] name[187,188] .[188,189] name[189,190] ;[190,191] var[192,195] name[196,197] =[198,199] new[200,203] name[204,205] ([205,206] name[206,207] ([207,208] )[208,209] )[209,210] ;[210,211] var[212,215] name[216,217] =[218,219] ([220,221] name[221,222] .[222,223] name[223,224] =[225,226] name[227,228] ([228,229] )[229,230] )[230,231] ;[231,232] }[233,234] end=234
```

## parses: tree

```
Program[0,234] sourceType="module"
  body: FunctionDeclaration[0,234]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="o"
    body: BlockStatement[13,234]
      body[0]: VariableDeclaration[15,34] kind="var"
        declarations: VariableDeclarator[19,33]
          id: Identifier[19,20] name="a"
          init: BinaryExpression[23,33] operator="+"
            left: MemberExpression[23,27]
              object: ObjectExpression[23,25]
              property: Identifier[26,27] name="x"
            right: CallExpression[30,33]
              callee: Identifier[30,31] name="g"
      body[1]: VariableDeclaration[35,62] kind="var"
        declarations: VariableDeclarator[39,61]
          id: Identifier[39,40] name="b"
          init: LogicalExpression[43,61] operator="||"
            left: MemberExpression[43,54]
              object: ClassExpression[44,51]
                body: ClassBody[49,51]
              property: Identifier[53,54] name="y"
            right: CallExpression[58,61]
              callee: Identifier[58,59] name="g"
      body[2]: VariableDeclaration[63,98] kind="var"
        declarations: VariableDeclarator[67,97]
          id: Identifier[67,68] name="c"
          init: ConditionalExpression[71,97]
            test: CallExpression[71,87]
              callee: FunctionExpression[72,84]
                body: BlockStatement[82,84]
            consequent: CallExpression[90,93]
              callee: Identifier[90,91] name="g"
            alternate: Literal[96,97] value=1 raw="1"
      body[3]: VariableDeclaration[99,129] kind="var"
        declarations: VariableDeclarator[103,128]
          id: Identifier[103,104] name="d"
          init: SequenceExpression[108,127]
            expressions[0]: CallExpression[108,122]
              callee: FunctionExpression[108,120]
                body: BlockStatement[118,120]
            expressions[1]: CallExpression[124,127]
              callee: Identifier[124,125] name="g"
      body[4]: VariableDeclaration[130,160] kind="var"
        declarations: VariableDeclarator[134,159]
          id: Identifier[134,135] name="e"
          init: TaggedTemplateExpression[138,159]
            tag: FunctionExpression[138,150]
              body: BlockStatement[148,150]
            quasi: TemplateLiteral[150,159]
              quasis[0]: TemplateElement[151,152] value={"raw":"t","cooked":"t"}
              quasis[1]: TemplateElement[158,158] value={"raw":"","cooked":""} tail
              expressions: CallExpression[154,157]
                callee: Identifier[154,155] name="g"
      body[5]: VariableDeclaration[161,176] kind="var"
        declarations: VariableDeclarator[165,175]
          id: Identifier[165,166] name="h"
          init: UpdateExpression[169,175] operator="++"
            argument: MemberExpression[169,173]
              object: ObjectExpression[169,171]
              property: Identifier[172,173] name="p"
      body[6]: VariableDeclaration[177,191] kind="var"
        declarations: VariableDeclarator[181,190]
          id: Identifier[181,182] name="i"
          init: UpdateExpression[185,190] prefix operator="++"
            argument: MemberExpression[187,190]
              object: Identifier[187,188] name="o"
              property: Identifier[189,190] name="p"
      body[7]: VariableDeclaration[192,211] kind="var"
        declarations: VariableDeclarator[196,210]
          id: Identifier[196,197] name="j"
          init: NewExpression[200,210]
            callee: Identifier[204,205] name="X"
            arguments: CallExpression[206,209]
              callee: Identifier[206,207] name="g"
      body[8]: VariableDeclaration[212,232] kind="var"
        declarations: VariableDeclarator[216,231]
          id: Identifier[216,217] name="k"
          init: AssignmentExpression[221,230] operator="="
            left: MemberExpression[221,224]
              object: Identifier[221,222] name="o"
              property: Identifier[223,224] name="q"
            right: CallExpression[227,230]
              callee: Identifier[227,228] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(o) {
  var a = {}.x + g();
  var b = class {}.y || g();
  var c = function () {}() ? g() : 1;
  var d = (function () {}(), g());
  var e = (function () {})`t${g()}`;
  var h = {}.p++;
  var i = ++o.p;
  var j = new X(g());
  var k = o.q = g();
}
```

## prints {"mode":"minify"}: code

```
function f(o){var a={}.x+g();var b=class{}.y||g();var c=function(){}()?g():1;var d=(function(){}(),g());var e=(function(){})`t${g()}`;var h={}.p++;var i=++o.p;var j=new X(g());var k=o.q=g()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a){({}).x+g();(class{}).y||g();g();(function(){})`t${g()}`;({}).p++;++a.p;new X(g());a.q=g()}
```

## prints {"mode":"copy"}: code

```
function f(o){ var a = {}.x + g(); var b = (class{}).y || g(); var c = (function(){})() ? g() : 1; var d = (function(){}(), g()); var e = function(){}`t${g()}`; var h = {}.p++; var i = ++o.p; var j = new X(g()); var k = (o.q = g()); }
```
