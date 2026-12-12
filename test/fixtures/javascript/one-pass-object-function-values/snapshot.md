## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] var[21,24] name[25,26] =[27,28] {[29,30] name[31,32] :[32,33] num[34,35] ,[35,36] name[37,38] :[38,39] function[40,48] ([49,50] )[50,51] {[52,53] return[54,60] this[61,65] ==/!=/===/!==[66,69] this[70,74] ;[74,75] }[76,77] }[78,79] ;[79,80] name[82,89] .[89,90] name[90,93] ([93,94] name[94,95] .[95,96] name[96,97] ,[97,98] name[99,100] .[100,101] name[101,102] )[102,103] ;[103,104] }[105,106] name[107,113] ([113,114] )[114,115] ;[115,116] function[118,126] name[127,138] ([138,139] )[139,140] {[141,142] var[144,147] name[148,149] =[150,151] {[152,153] name[154,155] :[155,156] string[157,160|158,159]="x" ,[160,161] name[162,163] :[163,164] ([165,166] name[166,167] )[167,168] =>[169,171] name[172,173] +/-[174,175] num[176,177] ,[177,178] name[179,180] :[180,181] num[182,183] }[184,185] ;[185,186] name[188,195] .[195,196] name[196,199] ([199,200] name[200,201] .[201,202] name[202,203] ,[203,204] name[205,206] .[206,207] name[207,208] )[208,209] ;[209,210] }[211,212] name[213,224] ([224,225] )[225,226] ;[226,227] function[229,237] name[238,249] ([249,250] )[250,251] {[252,253] var[255,258] name[259,260] =[261,262] {[263,264] name[265,266] :[266,267] num[268,269] ,[269,270] name[271,272] :[272,273] function[274,282] ([283,284] )[284,285] {[286,287] this[288,292] .[292,293] name[293,294] =[295,296] num[297,298] ;[298,299] }[300,301] }[302,303] ;[303,304] name[306,307] .[307,308] name[308,309] ([309,310] )[310,311] ;[311,312] name[314,321] .[321,322] name[322,325] ([325,326] name[326,327] .[327,328] name[328,329] )[329,330] ;[330,331] }[332,333] name[334,345] ([345,346] )[346,347] ;[347,348] function[350,358] name[359,372] ([372,373] )[373,374] {[375,376] var[378,381] name[382,383] =[384,385] {[386,387] name[388,389] :[389,390] num[391,392] ,[392,393] name[394,395] :[395,396] function[397,405] ([406,407] )[407,408] {[409,410] return[411,417] name[418,419] ;[419,420] }[421,422] }[423,424] ;[424,425] name[427,434] .[434,435] name[435,438] ([438,439] name[439,440] .[440,441] name[441,442] ,[442,443] name[444,445] .[445,446] name[446,447] ([447,448] )[448,449] .[449,450] name[450,451] )[451,452] ;[452,453] }[454,455] name[456,469] ([469,470] )[470,471] ;[471,472] function[474,482] name[483,495] ([495,496] )[496,497] {[498,499] var[501,504] name[505,506] =[507,508] {[509,510] name[511,512] :[512,513] num[514,515] ,[515,516] name[517,518] :[518,519] ([520,521] )[521,522] =>[523,525] {[526,527] name[528,529] .[529,530] name[530,531] =[532,533] num[534,535] ;[535,536] }[537,538] }[539,540] ;[540,541] var[543,546] name[547,548] =[549,550] name[551,552] .[552,553] name[553,554] ;[554,555] name[557,558] ([558,559] )[559,560] ;[560,561] name[563,570] .[570,571] name[571,574] ([574,575] name[575,576] .[576,577] name[577,578] )[578,579] ;[579,580] }[581,582] name[583,595] ([595,596] )[596,597] ;[597,598] end=599
```

## parses: tree

```
Program[0,599] sourceType="module"
  body[0]: FunctionDeclaration[0,106]
    id: Identifier[9,15] name="folded"
    body: BlockStatement[18,106]
      body[0]: VariableDeclaration[21,80] kind="var"
        declarations: VariableDeclarator[25,79]
          id: Identifier[25,26] name="o"
          init: ObjectExpression[29,79]
            properties[0]: Property[31,35] kind="init"
              key: Identifier[31,32] name="p"
              value: Literal[34,35] value=1 raw="1"
            properties[1]: Property[37,77] kind="init"
              key: Identifier[37,38] name="u"
              value: FunctionExpression[40,77]
                body: BlockStatement[52,77]
                  body: ReturnStatement[54,75]
                    argument: BinaryExpression[61,74] operator="==="
                      left: ThisExpression[61,65]
                      right: ThisExpression[70,74]
      body[1]: ExpressionStatement[82,104]
        expression: CallExpression[82,103]
          callee: MemberExpression[82,93]
            object: Identifier[82,89] name="console"
            property: Identifier[90,93] name="log"
          arguments[0]: MemberExpression[94,97]
            object: Identifier[94,95] name="o"
            property: Identifier[96,97] name="p"
          arguments[1]: MemberExpression[99,102]
            object: Identifier[99,100] name="o"
            property: Identifier[101,102] name="p"
  body[1]: ExpressionStatement[107,116]
    expression: CallExpression[107,115]
      callee: Identifier[107,113] name="folded"
  body[2]: FunctionDeclaration[118,212]
    id: Identifier[127,138] name="foldedArrow"
    body: BlockStatement[141,212]
      body[0]: VariableDeclaration[144,186] kind="var"
        declarations: VariableDeclarator[148,185]
          id: Identifier[148,149] name="o"
          init: ObjectExpression[152,185]
            properties[0]: Property[154,160] kind="init"
              key: Identifier[154,155] name="a"
              value: Literal[157,160] value="x" raw="\"x\""
            properties[1]: Property[162,177] kind="init"
              key: Identifier[162,163] name="f"
              value: ArrowFunctionExpression[165,177] expression
                params: Identifier[166,167] name="y"
                body: BinaryExpression[172,177] operator="+"
                  left: Identifier[172,173] name="y"
                  right: Literal[176,177] value=1 raw="1"
            properties[2]: Property[179,183] kind="init"
              key: Identifier[179,180] name="b"
              value: Literal[182,183] value=2 raw="2"
      body[1]: ExpressionStatement[188,210]
        expression: CallExpression[188,209]
          callee: MemberExpression[188,199]
            object: Identifier[188,195] name="console"
            property: Identifier[196,199] name="log"
          arguments[0]: MemberExpression[200,203]
            object: Identifier[200,201] name="o"
            property: Identifier[202,203] name="a"
          arguments[1]: MemberExpression[205,208]
            object: Identifier[205,206] name="o"
            property: Identifier[207,208] name="b"
  body[3]: ExpressionStatement[213,227]
    expression: CallExpression[213,226]
      callee: Identifier[213,224] name="foldedArrow"
  body[4]: FunctionDeclaration[229,333]
    id: Identifier[238,249] name="keptForCall"
    body: BlockStatement[252,333]
      body[0]: VariableDeclaration[255,304] kind="var"
        declarations: VariableDeclarator[259,303]
          id: Identifier[259,260] name="o"
          init: ObjectExpression[263,303]
            properties[0]: Property[265,269] kind="init"
              key: Identifier[265,266] name="a"
              value: Literal[268,269] value=1 raw="1"
            properties[1]: Property[271,301] kind="init"
              key: Identifier[271,272] name="f"
              value: FunctionExpression[274,301]
                body: BlockStatement[286,301]
                  body: ExpressionStatement[288,299]
                    expression: AssignmentExpression[288,298] operator="="
                      left: MemberExpression[288,294]
                        object: ThisExpression[288,292]
                        property: Identifier[293,294] name="a"
                      right: Literal[297,298] value=2 raw="2"
      body[1]: ExpressionStatement[306,312]
        expression: CallExpression[306,311]
          callee: MemberExpression[306,309]
            object: Identifier[306,307] name="o"
            property: Identifier[308,309] name="f"
      body[2]: ExpressionStatement[314,331]
        expression: CallExpression[314,330]
          callee: MemberExpression[314,325]
            object: Identifier[314,321] name="console"
            property: Identifier[322,325] name="log"
          arguments: MemberExpression[326,329]
            object: Identifier[326,327] name="o"
            property: Identifier[328,329] name="a"
  body[5]: ExpressionStatement[334,348]
    expression: CallExpression[334,347]
      callee: Identifier[334,345] name="keptForCall"
  body[6]: FunctionDeclaration[350,455]
    id: Identifier[359,372] name="keptForEscape"
    body: BlockStatement[375,455]
      body[0]: VariableDeclaration[378,425] kind="var"
        declarations: VariableDeclarator[382,424]
          id: Identifier[382,383] name="o"
          init: ObjectExpression[386,424]
            properties[0]: Property[388,392] kind="init"
              key: Identifier[388,389] name="a"
              value: Literal[391,392] value=1 raw="1"
            properties[1]: Property[394,422] kind="init"
              key: Identifier[394,395] name="f"
              value: FunctionExpression[397,422]
                body: BlockStatement[409,422]
                  body: ReturnStatement[411,420]
                    argument: Identifier[418,419] name="o"
      body[1]: ExpressionStatement[427,453]
        expression: CallExpression[427,452]
          callee: MemberExpression[427,438]
            object: Identifier[427,434] name="console"
            property: Identifier[435,438] name="log"
          arguments[0]: MemberExpression[439,442]
            object: Identifier[439,440] name="o"
            property: Identifier[441,442] name="a"
          arguments[1]: MemberExpression[444,451]
            object: CallExpression[444,449]
              callee: MemberExpression[444,447]
                object: Identifier[444,445] name="o"
                property: Identifier[446,447] name="f"
            property: Identifier[450,451] name="a"
  body[7]: ExpressionStatement[456,472]
    expression: CallExpression[456,471]
      callee: Identifier[456,469] name="keptForEscape"
  body[8]: FunctionDeclaration[474,582]
    id: Identifier[483,495] name="keptForWrite"
    body: BlockStatement[498,582]
      body[0]: VariableDeclaration[501,541] kind="var"
        declarations: VariableDeclarator[505,540]
          id: Identifier[505,506] name="o"
          init: ObjectExpression[509,540]
            properties[0]: Property[511,515] kind="init"
              key: Identifier[511,512] name="a"
              value: Literal[514,515] value=1 raw="1"
            properties[1]: Property[517,538] kind="init"
              key: Identifier[517,518] name="f"
              value: ArrowFunctionExpression[520,538]
                body: BlockStatement[526,538]
                  body: ExpressionStatement[528,536]
                    expression: AssignmentExpression[528,535] operator="="
                      left: MemberExpression[528,531]
                        object: Identifier[528,529] name="o"
                        property: Identifier[530,531] name="a"
                      right: Literal[534,535] value=3 raw="3"
      body[1]: VariableDeclaration[543,555] kind="var"
        declarations: VariableDeclarator[547,554]
          id: Identifier[547,548] name="h"
          init: MemberExpression[551,554]
            object: Identifier[551,552] name="o"
            property: Identifier[553,554] name="f"
      body[2]: ExpressionStatement[557,561]
        expression: CallExpression[557,560]
          callee: Identifier[557,558] name="h"
      body[3]: ExpressionStatement[563,580]
        expression: CallExpression[563,579]
          callee: MemberExpression[563,574]
            object: Identifier[563,570] name="console"
            property: Identifier[571,574] name="log"
          arguments: MemberExpression[575,578]
            object: Identifier[575,576] name="o"
            property: Identifier[577,578] name="a"
  body[9]: ExpressionStatement[583,598]
    expression: CallExpression[583,597]
      callee: Identifier[583,595] name="keptForWrite"
```

## prints {"mode":"beautify"}: code

```
function folded() {
  var o =
    {
      p: 1,
      u: function() {
        return this === this;
      }
    };
  console.log(o.p, o.p);
}
folded();
function foldedArrow() {
  var o = { a: "x", f: y => y + 1, b: 2 };
  console.log(o.a, o.b);
}
foldedArrow();
function keptForCall() {
  var o =
    {
      a: 1,
      f: function() {
        this.a = 2;
      }
    };
  o.f();
  console.log(o.a);
}
keptForCall();
function keptForEscape() {
  var o =
    {
      a: 1,
      f: function() {
        return o;
      }
    };
  console.log(o.a, o.f().a);
}
keptForEscape();
function keptForWrite() {
  var o =
    {
      a: 1,
      f: () => {
        o.a = 3;
      }
    };
  var h = o.f;
  h();
  console.log(o.a);
}
keptForWrite();
```

## prints {"mode":"minify"}: code

```
function folded(){var o={p:1,u:function(){return this===this}};console.log(o.p,o.p)}folded();function foldedArrow(){var o={a:"x",f:y=>y+1,b:2};console.log(o.a,o.b)}foldedArrow();function keptForCall(){var o={a:1,f:function(){this.a=2}};o.f();console.log(o.a)}keptForCall();function keptForEscape(){var o={a:1,f:function(){return o}};console.log(o.a,o.f().a)}keptForEscape();function keptForWrite(){var o={a:1,f:()=>{o.a=3}};var h=o.f;h();console.log(o.a)}keptForWrite();
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
console.log(1,1),console.log("x",2);var o={a:1,f:function(){this.a=2}};o.f(),console.log(o.a),function(){var o={a:1,f:function(){return o}};console.log(o.a,o.f().a)}(),function(){var o={a:1,f:()=>{o.a=3}};(0,o.f)(),console.log(o.a)}();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function folded(){console.log(1,1)}folded();function foldedArrow(){console.log("x",2)}foldedArrow();function keptForCall(){var o={a:1,f:function(){this.a=2}};o.f(),console.log(o.a)}keptForCall();function keptForEscape(){var o={a:1,f:function(){return o}};console.log(o.a,o.f().a)}keptForEscape();function keptForWrite(){var o={a:1,f:()=>{o.a=3}};(0,o.f)(),console.log(o.a)}keptForWrite();
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
function folded(){console.log(1,1)}folded();function foldedArrow(){console.log("x",2)}foldedArrow();function keptForCall(){var o={a:1,f:function(){this.a=2}};o.f(),console.log(o.a)}keptForCall();function keptForEscape(){var o={a:1,f:function(){return o}};console.log(o.a,o.f().a)}keptForEscape();function keptForWrite(){var o={a:1,f:()=>{o.a=3}};(0,o.f)(),console.log(o.a)}keptForWrite();
```

## prints {"mode":"copy"}: code

```
function folded() {
	var o = { p: 1, u: function () { return this === this; } };
	console.log(o.p, o.p);
}
folded();

function foldedArrow() {
	var o = { a: "x", f: (y) => y + 1, b: 2 };
	console.log(o.a, o.b);
}
foldedArrow();

function keptForCall() {
	var o = { a: 1, f: function () { this.a = 2; } };
	o.f();
	console.log(o.a);
}
keptForCall();

function keptForEscape() {
	var o = { a: 1, f: function () { return o; } };
	console.log(o.a, o.f().a);
}
keptForEscape();

function keptForWrite() {
	var o = { a: 1, f: () => { o.a = 3; } };
	var h = o.f;
	h();
	console.log(o.a);
}
keptForWrite();

```
