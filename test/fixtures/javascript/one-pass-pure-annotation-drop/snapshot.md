## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] name[25,26] )[26,27] {[28,29] return[31,37] {[38,39] name[40,41] :[41,42] function[43,51] ([52,53] )[53,54] {[55,56] return[57,63] this[64,68] ;[68,69] }[70,71] ,[71,72] name[73,74] :[74,75] name[76,77] }[78,79] ;[79,80] }[81,82] function[83,91] name[92,93] ([93,94] )[94,95] {[96,97] name[99,102] .[102,103] name[103,107] ([107,108] string[108,111|109,110]="b" )[111,112] ;[112,113] return[115,121] num[122,123] ;[123,124] }[125,126] function[127,135] name[136,137] ([137,138] )[138,139] {[140,141] }[141,142] comment[143,156|145,154|143,145]/* name[157,158] ([158,159] num[159,160] )[160,161] ;[161,162] comment[163,176|165,174|163,165]/* ([177,178] name[178,179] ([179,180] num[180,181] )[181,182] )[182,183] ;[183,184] ([185,186] comment[186,199|188,197|186,188]/* name[200,201] )[201,202] ([202,203] num[203,204] )[204,205] ;[205,206] comment[207,220|209,218|207,209]/* new[221,224] name[225,226] ([226,227] )[227,228] ;[228,229] comment[230,243|232,241|230,232]/* name[244,245] ([245,246] num[246,247] )[247,248] .[248,249] name[249,250] ([250,251] )[251,252] .[252,253] name[253,254] ([254,255] )[255,256] ;[256,257] ([258,259] comment[259,272|261,270|259,261]/* name[273,274] ([274,275] num[275,276] )[276,277] )[277,278] .[278,279] name[279,280] ([280,281] )[281,282] ;[282,283] ([284,285] comment[285,298|287,296|285,287]/* name[299,300] ([300,301] num[301,302] )[302,303] )[303,304] .[304,305] name[305,306] ;[306,307] comment[308,321|310,319|308,310]/* name[322,323] ([323,324] name[324,325] ([325,326] )[326,327] )[327,328] ;[328,329] name[330,335] :[335,336] comment[337,350|339,348|337,339]/* name[351,352] ([352,353] num[353,354] )[354,355] ;[355,356] if[357,359] ([360,361] name[361,364] .[364,365] name[365,371] </>/<=/>=[372,373] num[374,377] )[377,378] comment[379,392|381,390|379,381]/* name[393,394] ([394,395] num[395,396] )[396,397] ;[397,398] comment[399,410|401,408|399,401]/* comment[411,424|413,422|411,413]/* name[425,426] ([426,427] num[427,428] )[428,429] ;[429,430] var[431,434] name[435,439] =[440,441] comment[442,455|444,453|442,444]/* name[456,457] ([457,458] num[458,460] )[460,461] ;[461,462] name[463,470] .[470,471] name[471,474] ([474,475] name[475,478] .[478,479] name[479,483] ([483,484] )[484,485] ,[485,486] name[487,491] .[491,492] name[492,493] ,[493,494] name[495,496] ([496,497] )[497,498] )[498,499] ;[499,500] end=501
```

## parses: tree

```
Program[0,501] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,82]
    id: Identifier[23,24] name="a"
    params: Identifier[25,26] name="v"
    body: BlockStatement[28,82]
      body: ReturnStatement[31,80]
        argument: ObjectExpression[38,79]
          properties[0]: Property[40,71] kind="init"
            key: Identifier[40,41] name="x"
            value: FunctionExpression[43,71]
              body: BlockStatement[55,71]
                body: ReturnStatement[57,69]
                  argument: ThisExpression[64,68]
          properties[1]: Property[73,77] kind="init"
            key: Identifier[73,74] name="y"
            value: Identifier[76,77] name="v"
  body[2]: FunctionDeclaration[83,126]
    id: Identifier[92,93] name="b"
    body: BlockStatement[96,126]
      body[0]: ExpressionStatement[99,113]
        expression: CallExpression[99,112]
          callee: MemberExpression[99,107]
            object: Identifier[99,102] name="log"
            property: Identifier[103,107] name="push"
          arguments: Literal[108,111] value="b" raw="\"b\""
      body[1]: ReturnStatement[115,124]
        argument: Literal[122,123] value=2 raw="2"
  body[3]: FunctionDeclaration[127,142]
    id: Identifier[136,137] name="K"
    body: BlockStatement[140,142]
  body[4]: ExpressionStatement[157,162]
    expression: CallExpression[157,161]
      callee: Identifier[157,158] name="a"
      arguments: Literal[159,160] value=1 raw="1"
  body[5]: ExpressionStatement[177,184]
    expression: CallExpression[178,182]
      callee: Identifier[178,179] name="a"
      arguments: Literal[180,181] value=2 raw="2"
  body[6]: ExpressionStatement[185,206]
    expression: CallExpression[185,205]
      callee: Identifier[200,201] name="a"
      arguments: Literal[203,204] value=3 raw="3"
  body[7]: ExpressionStatement[221,229]
    expression: NewExpression[221,228]
      callee: Identifier[225,226] name="K"
  body[8]: ExpressionStatement[244,257]
    expression: CallExpression[244,256]
      callee: MemberExpression[244,254]
        object: CallExpression[244,252]
          callee: MemberExpression[244,250]
            object: CallExpression[244,248]
              callee: Identifier[244,245] name="a"
              arguments: Literal[246,247] value=4 raw="4"
            property: Identifier[249,250] name="x"
        property: Identifier[253,254] name="x"
  body[9]: ExpressionStatement[258,283]
    expression: CallExpression[258,282]
      callee: MemberExpression[258,280]
        object: CallExpression[273,277]
          callee: Identifier[273,274] name="a"
          arguments: Literal[275,276] value=5 raw="5"
        property: Identifier[279,280] name="x"
  body[10]: ExpressionStatement[284,307]
    expression: MemberExpression[284,306]
      object: CallExpression[299,303]
        callee: Identifier[299,300] name="a"
        arguments: Literal[301,302] value=6 raw="6"
      property: Identifier[305,306] name="y"
  body[11]: ExpressionStatement[322,329]
    expression: CallExpression[322,328]
      callee: Identifier[322,323] name="a"
      arguments: CallExpression[324,327]
        callee: Identifier[324,325] name="b"
  body[12]: LabeledStatement[330,356]
    label: Identifier[330,335] name="label"
    body: ExpressionStatement[351,356]
      expression: CallExpression[351,355]
        callee: Identifier[351,352] name="a"
        arguments: Literal[353,354] value=7 raw="7"
  body[13]: IfStatement[357,398]
    test: BinaryExpression[361,377] operator=">"
      left: MemberExpression[361,371]
        object: Identifier[361,364] name="log"
        property: Identifier[365,371] name="length"
      right: Literal[374,377] value=100 raw="100"
    consequent: ExpressionStatement[393,398]
      expression: CallExpression[393,397]
        callee: Identifier[393,394] name="a"
        arguments: Literal[395,396] value=8 raw="8"
  body[14]: ExpressionStatement[425,430]
    expression: CallExpression[425,429]
      callee: Identifier[425,426] name="a"
      arguments: Literal[427,428] value=9 raw="9"
  body[15]: VariableDeclaration[431,462] kind="var"
    declarations: VariableDeclarator[435,461]
      id: Identifier[435,439] name="kept"
      init: CallExpression[456,461]
        callee: Identifier[456,457] name="a"
        arguments: Literal[458,460] value=10 raw="10"
  body[16]: ExpressionStatement[463,500]
    expression: CallExpression[463,499]
      callee: MemberExpression[463,474]
        object: Identifier[463,470] name="console"
        property: Identifier[471,474] name="log"
      arguments[0]: CallExpression[475,485]
        callee: MemberExpression[475,483]
          object: Identifier[475,478] name="log"
          property: Identifier[479,483] name="join"
      arguments[1]: MemberExpression[487,493]
        object: Identifier[487,491] name="kept"
        property: Identifier[492,493] name="y"
      arguments[2]: CallExpression[495,498]
        callee: Identifier[495,496] name="b"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function a(v) {
  return {
    x: function () {
      return this;
    },
    y: v,
  };
}
function b() {
  log.push("b");
  return 2;
}
function K() {}
a(1);
a(2);
a(3);
new K();
a(4).x().x();
a(5).x();
a(6).y;
a(b());
label: a(7);
if (log.length > 100) a(8);
a(9);
var kept = a(10);
console.log(log.join(), kept.y, b());
```

## prints {"mode":"minify"}: code

```
var log=[];function a(v){return{x:function(){return this},y:v}}function b(){log.push("b");return 2}function K(){}a(1);a(2);a(3);new K;a(4).x().x();a(5).x();a(6).y;a(b());label:a(7);if(log.length>100)a(8);a(9);var kept=a(10);console.log(log.join(),kept.y,b());
```

## prints {"mode":"minify","compress":{"defaults":false,"side_effects":true},"mangle":false,"format":{"preserve_annotations":true}}: code

```
var log=[];function a(v){return{x:function(){return this},y:v}}function b(){log.push("b");return 2}function K(){}a(3);a(5).x();
/*@__PURE__*/a(6).y;b();if(log.length>100)/*@__PURE__*/;
/*! kept */var kept=/*@__PURE__*/a(10);console.log(log.join(),kept.y,b());
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"preserve_annotations":true}}: code

```
var log=[];function a(v){return{x:function(){return this},y:v}}function b(){return log.push("b"),2}function K(){}a(3),a(5).x();
/*@__PURE__*/a(6).y;b();if(log.length>100)/*@__PURE__*/;
/*! kept */var kept=/*@__PURE__*/a(10);console.log(log.join(),kept.y,b());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true},"format":{"preserve_annotations":true,"comments":"all"}}: code

```
var a=[];function n(a){return{x:function(){return this},y:a}}function o(){return a.push("b"),2}n(5).x();
/*@__PURE__*/n(6).y;o();if(a.length>100)/*@__PURE__*/;
/*! kept */var t=/*@__PURE__*/n(10);console.log(a.join(),t.y,o());
```

## prints {"mode":"copy"}: code

```
var log = [];
function a(v) {
	return { x: function () { return this; }, y: v };
}
function b() {
	log.push("b");
	return 2;
}
function K() {}
/*@__PURE__*/ a(1);
/*@__PURE__*/ (a(2));
(/*@__PURE__*/ a)(3);
/*@__PURE__*/ new K();
/*@__PURE__*/ a(4).x().x();
(/*@__PURE__*/ a(5)).x();
(/*@__PURE__*/ a(6)).y;
/*@__PURE__*/ a(b());
label: /*@__PURE__*/ a(7);
if (log.length > 100) /*@__PURE__*/ a(8);
/*! kept */ /*@__PURE__*/ a(9);
var kept = /*@__PURE__*/ a(10);
console.log(log.join(), kept.y, b());

```
