## tokenizes: tokens

```
try[0,3] {[3,4] }[4,5] catch[5,10] ([10,11] name[11,12] )[12,13] {[13,14] name[14,17] ([17,18] )[18,19] }[19,20] name[20,21] ([21,22] )[22,23] ;[23,24] try[24,27] {[27,28] }[28,29] finally[29,36] {[36,37] name[37,40] ([40,41] )[41,42] ;[42,43] name[43,44] ([44,45] )[45,46] }[46,47] name[47,48] ([48,49] )[49,50] ;[50,51] try[51,54] {[54,55] }[55,56] catch[56,61] ([61,62] name[62,63] )[63,64] {[64,65] name[65,68] ([68,69] )[69,70] }[70,71] finally[71,78] {[78,79] name[79,82] ([82,83] )[83,84] }[84,85] try[85,88] {[88,89] }[89,90] finally[90,97] {[97,98] }[98,99] try[99,102] {[102,103] }[103,104] catch[104,109] ([109,110] name[110,111] )[111,112] {[112,113] var[113,116] name[117,118] }[118,119] function[119,127] name[128,129] ([129,130] )[130,131] {[131,132] name[132,133] ([133,134] )[134,135] ;[135,136] try[136,139] {[139,140] }[140,141] finally[141,148] {[148,149] if[149,151] ([151,152] name[152,153] )[153,154] name[154,155] ([155,156] )[156,157] }[157,158] name[158,159] ([159,160] )[160,161] }[161,162] if[162,164] ([164,165] name[165,166] )[166,167] try[167,170] {[170,171] }[171,172] finally[172,179] {[179,180] name[180,181] ([181,182] )[182,183] }[183,184] try[184,187] {[187,188] }[188,189] finally[189,196] {[196,197] name[197,200] name[201,202] =[202,203] name[203,204] ([204,205] )[205,206] ;[206,207] name[207,208] ([208,209] name[209,210] ,[210,211] name[211,212] )[212,213] }[213,214] for[214,217] ([217,218] ;[218,219] true[219,223] ;[223,224] )[224,225] name[225,228] ([228,229] )[229,230] ;[230,231] for[231,234] ([234,235] var[235,238] name[239,240] =[240,241] num[241,242] ;[242,243] !/~[243,244] num[244,245] ;[245,246] name[246,247] ++/--[247,249] )[249,250] name[250,251] ([251,252] )[252,253] ;[253,254] while[254,259] ([259,260] num[260,261] )[261,262] name[262,263] ([263,264] )[264,265] ;[265,266] for[266,269] ([269,270] ;[270,271] false[271,276] ;[276,277] name[277,278] ++/--[278,280] )[280,281] name[281,282] ([282,283] )[283,284] ;[284,285] for[285,288] ([288,289] ;[289,290] num[290,291] ;[291,292] )[292,293] var[293,296] name[297,298] =[298,299] num[299,300] end=300
```

## parses: tree

```
Program[0,300] sourceType="module"
  body[0]: TryStatement[0,20]
    block: BlockStatement[3,5]
    handler: CatchClause[5,20]
      param: Identifier[11,12] name="e"
      body: BlockStatement[13,20]
        body: ExpressionStatement[14,19]
          expression: CallExpression[14,19]
            callee: Identifier[14,17] name="foo"
  body[1]: ExpressionStatement[20,24]
    expression: CallExpression[20,23]
      callee: Identifier[20,21] name="a"
  body[2]: TryStatement[24,47]
    block: BlockStatement[27,29]
    finalizer: BlockStatement[36,47]
      body[0]: ExpressionStatement[37,43]
        expression: CallExpression[37,42]
          callee: Identifier[37,40] name="foo"
      body[1]: ExpressionStatement[43,46]
        expression: CallExpression[43,46]
          callee: Identifier[43,44] name="x"
  body[3]: ExpressionStatement[47,51]
    expression: CallExpression[47,50]
      callee: Identifier[47,48] name="b"
  body[4]: TryStatement[51,85]
    block: BlockStatement[54,56]
    handler: CatchClause[56,71]
      param: Identifier[62,63] name="e"
      body: BlockStatement[64,71]
        body: ExpressionStatement[65,70]
          expression: CallExpression[65,70]
            callee: Identifier[65,68] name="foo"
    finalizer: BlockStatement[78,85]
      body: ExpressionStatement[79,84]
        expression: CallExpression[79,84]
          callee: Identifier[79,82] name="bar"
  body[5]: TryStatement[85,99]
    block: BlockStatement[88,90]
    finalizer: BlockStatement[97,99]
  body[6]: TryStatement[99,119]
    block: BlockStatement[102,104]
    handler: CatchClause[104,119]
      param: Identifier[110,111] name="e"
      body: BlockStatement[112,119]
        body: VariableDeclaration[113,118] kind="var"
          declarations: VariableDeclarator[117,118]
            id: Identifier[117,118] name="v"
  body[7]: FunctionDeclaration[119,162]
    id: Identifier[128,129] name="f"
    body: BlockStatement[131,162]
      body[0]: ExpressionStatement[132,136]
        expression: CallExpression[132,135]
          callee: Identifier[132,133] name="g"
      body[1]: TryStatement[136,158]
        block: BlockStatement[139,141]
        finalizer: BlockStatement[148,158]
          body: IfStatement[149,157]
            test: Identifier[152,153] name="a"
            consequent: ExpressionStatement[154,157]
              expression: CallExpression[154,157]
                callee: Identifier[154,155] name="b"
      body[2]: ExpressionStatement[158,161]
        expression: CallExpression[158,161]
          callee: Identifier[158,159] name="c"
  body[8]: IfStatement[162,184]
    test: Identifier[165,166] name="x"
    consequent: TryStatement[167,184]
      block: BlockStatement[170,172]
      finalizer: BlockStatement[179,184]
        body: ExpressionStatement[180,183]
          expression: CallExpression[180,183]
            callee: Identifier[180,181] name="y"
  body[9]: TryStatement[184,214]
    block: BlockStatement[187,189]
    finalizer: BlockStatement[196,214]
      body[0]: VariableDeclaration[197,207] kind="let"
        declarations: VariableDeclarator[201,206]
          id: Identifier[201,202] name="q"
          init: CallExpression[203,206]
            callee: Identifier[203,204] name="f"
      body[1]: ExpressionStatement[207,213]
        expression: CallExpression[207,213]
          callee: Identifier[207,208] name="g"
          arguments[0]: Identifier[209,210] name="q"
          arguments[1]: Identifier[211,212] name="q"
  body[10]: ForStatement[214,231]
    test: Literal[219,223] value=true raw="true"
    body: ExpressionStatement[225,231]
      expression: CallExpression[225,230]
        callee: Identifier[225,228] name="foo"
  body[11]: ForStatement[231,254]
    init: VariableDeclaration[235,242] kind="var"
      declarations: VariableDeclarator[239,242]
        id: Identifier[239,240] name="i"
        init: Literal[241,242] value=0 raw="0"
    test: UnaryExpression[243,245] prefix operator="!"
      argument: Literal[244,245] value=0 raw="0"
    update: UpdateExpression[246,249] operator="++"
      argument: Identifier[246,247] name="i"
    body: ExpressionStatement[250,254]
      expression: CallExpression[250,253]
        callee: Identifier[250,251] name="k"
  body[12]: WhileStatement[254,266]
    test: Literal[260,261] value=0 raw="0"
    body: ExpressionStatement[262,266]
      expression: CallExpression[262,265]
        callee: Identifier[262,263] name="g"
  body[13]: ForStatement[266,285]
    test: Literal[271,276] value=false raw="false"
    update: UpdateExpression[277,280] operator="++"
      argument: Identifier[277,278] name="i"
    body: ExpressionStatement[281,285]
      expression: CallExpression[281,284]
        callee: Identifier[281,282] name="h"
  body[14]: ForStatement[285,300]
    test: Literal[290,291] value=0 raw="0"
    body: VariableDeclaration[293,300] kind="var"
      declarations: VariableDeclarator[297,300]
        id: Identifier[297,298] name="w"
        init: Literal[299,300] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
try {} catch (e) {
  foo();
}
a();
try {} finally {
  foo();
  x();
}
b();
try {} catch (e) {
  foo();
} finally {
  bar();
}
try {} finally {}
try {} catch (e) {
  var v;
}
function f() {
  g();
  try {} finally {
    if (a) b();
  }
  c();
}
if (x) try {} finally {
  y();
}
try {} finally {
  let q = f();
  g(q, q);
}
for (;true;) foo();
for (var i = 0; !0; i++) k();
while (0) g();
for (;false; i++) h();
for (;0;) var w = 0;
```

## prints {"mode":"minify"}: code

```
try{}catch(e){foo()}a();try{}finally{foo();x()}b();try{}catch(e){foo()}finally{bar()}try{}finally{}try{}catch(e){var v}function f(){g();try{}finally{if(a)b()}c()}if(x)try{}finally{y()}try{}finally{let q=f();g(q,q)}for(;true;)foo();for(var i=0;!0;i++)k();while(0)g();for(;false;i++)h();for(;0;)var w=0;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
a(),foo(),x(),b(),bar();var v;function f(){g();if(a)b();c()}if(x)try{}finally{y()}{let r=f();g(r,r)}for(;;)foo();for(var i=0;;i++)k();var w;
```

## prints {"mode":"copy"}: code

```
try{}catch(e){foo()}a();try{}finally{foo();x()}b();try{}catch(e){foo()}finally{bar()}try{}finally{}try{}catch(e){var v}function f(){g();try{}finally{if(a)b()}c()}if(x)try{}finally{y()}try{}finally{let q=f();g(q,q)}for(;true;)foo();for(var i=0;!0;i++)k();while(0)g();for(;false;i++)h();for(;0;)var w=0
```
