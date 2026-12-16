## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] var[14,17] name[18,19] =[20,21] {[22,23] name[24,25] :[25,26] num[27,28] }[29,30] ;[30,31] function[32,40] name[41,42] ([42,43] name[43,44] )[44,45] {[46,47] name[49,56] .[56,57] name[57,60] ([60,61] string[61,64|62,63]="f" ,[64,65] name[66,67] )[67,68] ;[68,69] return[71,77] name[78,79] ;[79,80] }[81,82] function[83,91] name[92,100] ([100,101] name[101,102] )[102,103] {[104,105] var[107,110] name[111,112] =[113,114] name[115,116] ([116,117] num[117,118] )[118,119] ;[119,120] name[122,123] ([123,124] num[124,125] )[125,126] ;[126,127] var[129,132] name[133,134] =[135,136] name[137,138] ?[139,140] name[141,142] ([142,143] num[143,144] )[144,145] :[146,147] name[148,149] ;[149,150] return[152,158] name[159,160] ([160,161] num[161,162] )[162,163] ;[163,164] }[165,166] function[167,175] name[176,181] ([181,182] )[182,183] {[184,185] name[187,188] ([188,189] num[189,190] )[190,191] ;[191,192] for[194,197] ([198,199] var[199,202] name[203,204] =[205,206] name[207,208] ([208,209] num[209,210] )[210,211] ;[211,212] num[213,214] ;[214,215] )[216,217] ;[217,218] name[220,221] :[221,222] for[223,226] ([227,228] name[228,229] ([229,230] num[230,231] )[231,232] ;[232,233] !/~[234,235] num[235,236] ;[236,237] )[238,239] continue[240,248] name[249,250] ;[250,251] return[253,259] num[260,261] ;[261,262] }[263,264] function[265,273] name[274,281] ([281,282] )[282,283] {[284,285] class[287,292] name[293,294] {[295,296] name[299,305] name[306,307] =[308,309] name[310,311] ([311,312] num[312,313] )[313,314] ;[314,315] }[317,318] name[320,321] ([321,322] num[322,324] )[324,325] ;[325,326] }[327,328] function[329,337] name[338,342] ([342,343] name[343,344] )[344,345] {[346,347] var[349,352] name[353,354] =[355,356] name[357,358] ([358,359] num[359,361] )[361,362] ,[362,363] name[366,367] =[368,369] name[370,371] ([371,372] num[372,374] )[374,375] ;[375,376] name[378,379] ([379,380] num[380,382] )[382,383] ;[383,384] return[386,392] name[393,394] ;[394,395] }[396,397] comment[398,457|400,457|398,400]// function[458,466] name[467,473] ([473,474] name[474,475] )[475,476] {[477,478] var[480,483] name[484,485] =[486,487] name[488,489] ([489,490] num[490,492] )[492,493] ;[493,494] var[496,499] name[500,501] =[502,503] class[504,509] extends[510,517] name[518,519] {[520,521] }[521,522] ,[522,523] name[526,527] =[528,529] function[530,538] ([539,540] )[540,541] {[542,543] name[547,548] ([548,549] num[549,551] )[551,552] ;[552,553] }[556,557] ([557,558] )[558,559] ;[559,560] return[562,568] num[569,571] ;[571,572] }[573,574] name[575,582] .[582,583] name[583,586] ([586,587] name[587,595] ([595,596] name[596,597] )[597,598] ,[598,599] name[600,608] ([608,609] num[609,610] )[610,611] ,[611,612] name[613,618] ([618,619] )[619,620] ,[620,621] name[622,627] ([627,628] )[628,629] ,[629,630] name[631,638] ([638,639] )[639,640] ,[640,641] name[642,649] ([649,650] )[650,651] )[651,652] ;[652,653] name[654,661] .[661,662] name[662,665] ([665,666] name[666,670] ([670,671] num[671,672] )[672,673] ,[673,674] name[675,679] ([679,680] num[680,681] )[681,682] ,[682,683] name[684,690] ([690,691] name[691,697] )[697,698] )[698,699] ;[699,700] end=701
```

## parses: tree

```
Program[0,701] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: VariableDeclaration[14,31] kind="var"
    declarations: VariableDeclarator[18,30]
      id: Identifier[18,19] name="o"
      init: ObjectExpression[22,30]
        properties: Property[24,28] kind="init"
          key: Identifier[24,25] name="a"
          value: Literal[27,28] value=1 raw="1"
  body[2]: FunctionDeclaration[32,82]
    id: Identifier[41,42] name="f"
    params: Identifier[43,44] name="n"
    body: BlockStatement[46,82]
      body[0]: ExpressionStatement[49,69]
        expression: CallExpression[49,68]
          callee: MemberExpression[49,60]
            object: Identifier[49,56] name="console"
            property: Identifier[57,60] name="log"
          arguments[0]: Literal[61,64] value="f" raw="\"f\""
          arguments[1]: Identifier[66,67] name="n"
      body[1]: ReturnStatement[71,80]
        argument: Identifier[78,79] name="n"
  body[3]: FunctionDeclaration[83,166]
    id: Identifier[92,100] name="declared"
    params: Identifier[101,102] name="x"
    body: BlockStatement[104,166]
      body[0]: VariableDeclaration[107,120] kind="var"
        declarations: VariableDeclarator[111,119]
          id: Identifier[111,112] name="b"
          init: CallExpression[115,119]
            callee: Identifier[115,116] name="f"
            arguments: Literal[117,118] value=1 raw="1"
      body[1]: ExpressionStatement[122,127]
        expression: CallExpression[122,126]
          callee: Identifier[122,123] name="f"
          arguments: Literal[124,125] value=2 raw="2"
      body[2]: VariableDeclaration[129,150] kind="var"
        declarations: VariableDeclarator[133,149]
          id: Identifier[133,134] name="c"
          init: ConditionalExpression[137,149]
            test: Identifier[137,138] name="x"
            consequent: CallExpression[141,145]
              callee: Identifier[141,142] name="f"
              arguments: Literal[143,144] value=3 raw="3"
            alternate: Identifier[148,149] name="x"
      body[3]: ReturnStatement[152,164]
        argument: CallExpression[159,163]
          callee: Identifier[159,160] name="f"
          arguments: Literal[161,162] value=4 raw="4"
  body[4]: FunctionDeclaration[167,264]
    id: Identifier[176,181] name="heads"
    body: BlockStatement[184,264]
      body[0]: ExpressionStatement[187,192]
        expression: CallExpression[187,191]
          callee: Identifier[187,188] name="f"
          arguments: Literal[189,190] value=5 raw="5"
      body[1]: ForStatement[194,218]
        init: VariableDeclaration[199,211] kind="var"
          declarations: VariableDeclarator[203,211]
            id: Identifier[203,204] name="b"
            init: CallExpression[207,211]
              callee: Identifier[207,208] name="f"
              arguments: Literal[209,210] value=6 raw="6"
        test: Literal[213,214] value=0 raw="0"
        body: EmptyStatement[217,218]
      body[2]: LabeledStatement[220,251]
        label: Identifier[220,221] name="L"
        body: ForStatement[223,251]
          init: CallExpression[228,232]
            callee: Identifier[228,229] name="f"
            arguments: Literal[230,231] value=7 raw="7"
          test: UnaryExpression[234,236] prefix operator="!"
            argument: Literal[235,236] value=1 raw="1"
          body: ContinueStatement[240,251]
            label: Identifier[249,250] name="L"
      body[3]: ReturnStatement[253,262]
        argument: Literal[260,261] value=8 raw="8"
  body[5]: FunctionDeclaration[265,328]
    id: Identifier[274,281] name="classes"
    body: BlockStatement[284,328]
      body[0]: ClassDeclaration[287,318]
        id: Identifier[293,294] name="X"
        body: ClassBody[295,318]
          body: PropertyDefinition[299,315] static
            key: Identifier[306,307] name="a"
            value: CallExpression[310,314]
              callee: Identifier[310,311] name="f"
              arguments: Literal[312,313] value=9 raw="9"
      body[1]: ExpressionStatement[320,326]
        expression: CallExpression[320,325]
          callee: Identifier[320,321] name="f"
          arguments: Literal[322,324] value=10 raw="10"
  body[6]: FunctionDeclaration[329,397]
    id: Identifier[338,342] name="kept"
    params: Identifier[343,344] name="x"
    body: BlockStatement[346,397]
      body[0]: VariableDeclaration[349,376] kind="var"
        declarations[0]: VariableDeclarator[353,362]
          id: Identifier[353,354] name="b"
          init: CallExpression[357,362]
            callee: Identifier[357,358] name="f"
            arguments: Literal[359,361] value=11 raw="11"
        declarations[1]: VariableDeclarator[366,375]
          id: Identifier[366,367] name="c"
          init: CallExpression[370,375]
            callee: Identifier[370,371] name="f"
            arguments: Literal[372,374] value=12 raw="12"
      body[1]: ExpressionStatement[378,384]
        expression: CallExpression[378,383]
          callee: Identifier[378,379] name="f"
          arguments: Literal[380,382] value=13 raw="13"
      body[2]: ReturnStatement[386,395]
        argument: Identifier[393,394] name="x"
  body[7]: FunctionDeclaration[458,574]
    id: Identifier[467,473] name="values"
    params: Identifier[474,475] name="B"
    body: BlockStatement[477,574]
      body[0]: VariableDeclaration[480,494] kind="var"
        declarations: VariableDeclarator[484,493]
          id: Identifier[484,485] name="a"
          init: CallExpression[488,493]
            callee: Identifier[488,489] name="f"
            arguments: Literal[490,492] value=14 raw="14"
      body[1]: VariableDeclaration[496,560] kind="var"
        declarations[0]: VariableDeclarator[500,522]
          id: Identifier[500,501] name="b"
          init: ClassExpression[504,522]
            superClass: Identifier[518,519] name="B"
            body: ClassBody[520,522]
        declarations[1]: VariableDeclarator[526,559]
          id: Identifier[526,527] name="c"
          init: CallExpression[530,559]
            callee: FunctionExpression[530,557]
              body: BlockStatement[542,557]
                body: ExpressionStatement[547,553]
                  expression: CallExpression[547,552]
                    callee: Identifier[547,548] name="f"
                    arguments: Literal[549,551] value=15 raw="15"
      body[2]: ReturnStatement[562,572]
        argument: Literal[569,571] value=16 raw="16"
  body[8]: ExpressionStatement[575,653]
    expression: CallExpression[575,652]
      callee: MemberExpression[575,586]
        object: Identifier[575,582] name="console"
        property: Identifier[583,586] name="log"
      arguments[0]: CallExpression[587,598]
        callee: Identifier[587,595] name="declared"
        arguments: Identifier[596,597] name="o"
      arguments[1]: CallExpression[600,611]
        callee: Identifier[600,608] name="declared"
        arguments: Literal[609,610] value=0 raw="0"
      arguments[2]: CallExpression[613,620]
        callee: Identifier[613,618] name="heads"
      arguments[3]: CallExpression[622,629]
        callee: Identifier[622,627] name="heads"
      arguments[4]: CallExpression[631,640]
        callee: Identifier[631,638] name="classes"
      arguments[5]: CallExpression[642,651]
        callee: Identifier[642,649] name="classes"
  body[9]: ExpressionStatement[654,700]
    expression: CallExpression[654,699]
      callee: MemberExpression[654,665]
        object: Identifier[654,661] name="console"
        property: Identifier[662,665] name="log"
      arguments[0]: CallExpression[666,673]
        callee: Identifier[666,670] name="kept"
        arguments: Literal[671,672] value=1 raw="1"
      arguments[1]: CallExpression[675,682]
        callee: Identifier[675,679] name="kept"
        arguments: Literal[680,681] value=2 raw="2"
      arguments[2]: CallExpression[684,698]
        callee: Identifier[684,690] name="values"
        arguments: Identifier[691,697] name="Object"
```

## prints {"mode":"beautify"}: code

```
"use strict";
var o = { a: 1 };
function f(n) {
  console.log("f", n);
  return n;
}
function declared(x) {
  var b = f(1);
  f(2);
  var c = x ? f(3) : x;
  return f(4);
}
function heads() {
  f(5);
  for (var b = f(6); 0;) ;
  L: for (f(7); !1;) continue L;
  return 8;
}
function classes() {
  class X {
    static a=f(9);
  }
  f(10);
}
function kept(x) {
  var b = f(11), c = f(12);
  f(13);
  return x;
}
function values(B) {
  var a = f(14);
  var b = class extends B {},
  c =
    function () {
      f(15);
    }();
  return 16;
}
console.log(declared(o), declared(0), heads(), heads(), classes(), classes());
console.log(kept(1), kept(2), values(Object));
```

## prints {"mode":"minify"}: code

```
"use strict";var o={a:1};function f(n){console.log("f",n);return n}function declared(x){var b=f(1);f(2);var c=x?f(3):x;return f(4)}function heads(){f(5);for(var b=f(6);0;);L:for(f(7);!1;)continue L;return 8}function classes(){class X{static a=f(9)}f(10)}function kept(x){var b=f(11),c=f(12);f(13);return x}function values(B){var a=f(14);var b=class extends B{},c=function(){f(15)}();return 16}console.log(declared(o),declared(0),heads(),heads(),classes(),classes());console.log(kept(1),kept(2),values(Object));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
"use strict";function f(n){return console.log("f",n),n}function declared(x){return f(1),f(2),x&&f(3),f(4)}function heads(){return f(5),f(6),f(7),8}function classes(){f(9),f(10)}function kept(x){return f(11),f(12),f(13),x}console.log(declared({a:1}),declared(0),heads(),heads(),classes(),classes()),console.log(kept(1),kept(2),function(B){return f(14),class extends B{},f(15),16}(Object));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
"use strict";var o={a:1};function f(n){return console.log("f",n),n}function declared(x){return f(1),f(2),x&&f(3),f(4)}function heads(){return f(5),f(6),f(7),8}function classes(){f(9),f(10)}function kept(x){return f(11),f(12),f(13),x}function values(B){return f(14),class extends B{},f(15),16}console.log(declared(o),declared(0),heads(),heads(),classes(),classes()),console.log(kept(1),kept(2),values(Object));
```

## prints {"mode":"minify","compress":{"keep_fnames":true},"mangle":{"keep_fnames":true}}: code

```
"use strict";var o={a:1};function f(e){return console.log("f",e),e}function declared(e){return f(1),f(2),e&&f(3),f(4)}function heads(){return f(5),f(6),f(7),8}function classes(){f(9),f(10)}function kept(e){return f(11),f(12),f(13),e}function values(e){return f(14),class extends e{},f(15),16}console.log(declared(o),declared(0),heads(),heads(),classes(),classes()),console.log(kept(1),kept(2),values(Object));
```

## prints {"mode":"copy"}: code

```
"use strict";
var o = { a: 1 };
function f(n) {
	console.log("f", n);
	return n;
}
function declared(x) {
	var b = f(1);
	f(2);
	var c = x ? f(3) : x;
	return f(4);
}
function heads() {
	f(5);
	for (var b = f(6); 0; );
	L: for (f(7); !1; ) continue L;
	return 8;
}
function classes() {
	class X {
		static a = f(9);
	}
	f(10);
}
function kept(x) {
	var b = f(11),
		c = f(12);
	f(13);
	return x;
}
// A value joined after another's comma opens no statement.
function values(B) {
	var a = f(14);
	var b = class extends B {},
		c = function () {
			f(15);
		}();
	return 16;
}
console.log(declared(o), declared(0), heads(), heads(), classes(), classes());
console.log(kept(1), kept(2), values(Object));

```
