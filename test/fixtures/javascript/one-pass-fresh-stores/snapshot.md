## tokenizes: tokens

```
comment[0,73|2,73|0,2]// comment[74,102|76,102|74,76]// var[103,106] name[107,110] =[111,112] [[113,114] ][114,115] ;[115,116] function[117,125] name[126,135] ([135,136] )[136,137] {[138,139] regexp[141,146|142,145]=/abc/ .[146,147] name[147,152] =[153,154] num[155,156] ,[156,157] ([158,159] this[159,163] .[163,164] name[164,169] =[170,171] [[172,173] ][173,174] )[174,175] ;[175,176] }[177,178] name[179,186] .[186,187] name[187,190] ([190,191] new[191,194] name[195,204] ([204,205] )[205,206] .[206,207] name[207,212] .[212,213] name[213,219] )[219,220] ;[220,221] ([222,223] function[223,231] ([232,233] )[233,234] {[235,236] }[236,237] )[237,238] .[238,239] name[239,248] .[248,249] name[249,256] =[257,258] name[259,262] .[262,263] name[263,267] ([267,268] string[268,279|269,278]="prototype" )[279,280] ;[280,281] [[282,283] num[283,284] ][284,285] [[285,286] num[286,287] ][287,288] =[289,290] name[291,294] .[294,295] name[295,299] ([299,300] string[300,309|301,308]="element" )[309,310] ;[310,311] name[312,319] .[319,320] name[320,323] ([323,324] name[324,327] .[327,328] name[328,332] ([332,333] )[333,334] )[334,335] ;[335,336] comment[337,407|339,407|337,339]// try[408,411] {[412,413] ([415,416] function[416,424] ([425,426] )[426,427] {[428,429] string[432,444|433,443]="use strict" ;[444,445] string[448,453|449,452]="abc" .[453,454] name[454,455] =[456,457] string[458,461|459,460]="g" ;[461,462] }[464,465] )[465,466] ([466,467] )[467,468] ;[468,469] }[470,471] catch[472,477] ([478,479] name[479,484] )[484,485] {[486,487] name[489,496] .[496,497] name[497,500] ([500,501] name[501,506] instanceof[507,517] name[518,527] )[527,528] ;[528,529] }[530,531] try[532,535] {[536,537] ([539,540] function[540,548] ([549,550] )[550,551] {[552,553] string[556,568|557,567]="use strict" ;[568,569] regexp[572,575|573,574]=/a/ .[575,576] name[576,582] =[583,584] string[585,588|586,587]="b" ;[588,589] }[591,592] )[592,593] ([593,594] )[594,595] ;[595,596] }[597,598] catch[599,604] ([605,606] name[606,611] )[611,612] {[613,614] name[616,623] .[623,624] name[624,627] ([627,628] name[628,633] instanceof[634,644] name[645,654] )[654,655] ;[655,656] }[657,658] try[659,662] {[663,664] [[666,667] ][667,668] .[668,669] name[669,675] =[676,677] +/-[678,679] num[679,680] ;[680,681] }[682,683] catch[684,689] ([690,691] name[691,696] )[696,697] {[698,699] name[701,708] .[708,709] name[709,712] ([712,713] name[713,718] instanceof[719,729] name[730,740] )[740,741] ;[741,742] }[743,744] var[745,748] name[749,754] =[755,756] {[757,758] }[758,759] ;[759,760] ([761,762] {[762,763] }[763,764] )[764,765] .[765,766] name[766,775] =[776,777] name[778,783] ;[783,784] name[785,792] .[792,793] name[793,796] ([796,797] typeof[797,803] name[804,809] )[809,810] ;[810,811] end=812
```

## parses: tree

```
Program[0,812] sourceType="module"
  body[0]: VariableDeclaration[103,116] kind="var"
    declarations: VariableDeclarator[107,115]
      id: Identifier[107,110] name="log"
      init: ArrayExpression[113,115]
  body[1]: FunctionDeclaration[117,178]
    id: Identifier[126,135] name="Simulator"
    body: BlockStatement[138,178]
      body: ExpressionStatement[141,176]
        expression: SequenceExpression[141,175]
          expressions[0]: AssignmentExpression[141,156] operator="="
            left: MemberExpression[141,152]
              object: Literal[141,146] raw="/abc/"
              property: Identifier[147,152] name="index"
            right: Literal[155,156] value=1 raw="1"
          expressions[1]: AssignmentExpression[159,174] operator="="
            left: MemberExpression[159,169]
              object: ThisExpression[159,163]
              property: Identifier[164,169] name="parts"
            right: ArrayExpression[172,174]
  body[2]: ExpressionStatement[179,221]
    expression: CallExpression[179,220]
      callee: MemberExpression[179,190]
        object: Identifier[179,186] name="console"
        property: Identifier[187,190] name="log"
      arguments: MemberExpression[191,219]
        object: MemberExpression[191,212]
          object: NewExpression[191,206]
            callee: Identifier[195,204] name="Simulator"
          property: Identifier[207,212] name="parts"
        property: Identifier[213,219] name="length"
  body[3]: ExpressionStatement[222,281]
    expression: AssignmentExpression[222,280] operator="="
      left: MemberExpression[222,256]
        object: MemberExpression[222,248]
          object: FunctionExpression[223,237]
            body: BlockStatement[235,237]
          property: Identifier[239,248] name="prototype"
        property: Identifier[249,256] name="destroy"
      right: CallExpression[259,280]
        callee: MemberExpression[259,267]
          object: Identifier[259,262] name="log"
          property: Identifier[263,267] name="push"
        arguments: Literal[268,279] value="prototype" raw="\"prototype\""
  body[4]: ExpressionStatement[282,311]
    expression: AssignmentExpression[282,310] operator="="
      left: MemberExpression[282,288] computed
        object: ArrayExpression[282,285]
          elements: Literal[283,284] value=1 raw="1"
        property: Literal[286,287] value=0 raw="0"
      right: CallExpression[291,310]
        callee: MemberExpression[291,299]
          object: Identifier[291,294] name="log"
          property: Identifier[295,299] name="push"
        arguments: Literal[300,309] value="element" raw="\"element\""
  body[5]: ExpressionStatement[312,336]
    expression: CallExpression[312,335]
      callee: MemberExpression[312,323]
        object: Identifier[312,319] name="console"
        property: Identifier[320,323] name="log"
      arguments: CallExpression[324,334]
        callee: MemberExpression[324,332]
          object: Identifier[324,327] name="log"
          property: Identifier[328,332] name="join"
  body[6]: TryStatement[408,531]
    block: BlockStatement[412,471]
      body: ExpressionStatement[415,469]
        expression: CallExpression[415,468]
          callee: FunctionExpression[416,465]
            body: BlockStatement[428,465]
              body[0]: ExpressionStatement[432,445] directive="use strict"
                expression: Literal[432,444] value="use strict" raw="\"use strict\""
              body[1]: ExpressionStatement[448,462]
                expression: AssignmentExpression[448,461] operator="="
                  left: MemberExpression[448,455]
                    object: Literal[448,453] value="abc" raw="\"abc\""
                    property: Identifier[454,455] name="b"
                  right: Literal[458,461] value="g" raw="\"g\""
    handler: CatchClause[472,531]
      param: Identifier[479,484] name="error"
      body: BlockStatement[486,531]
        body: ExpressionStatement[489,529]
          expression: CallExpression[489,528]
            callee: MemberExpression[489,500]
              object: Identifier[489,496] name="console"
              property: Identifier[497,500] name="log"
            arguments: BinaryExpression[501,527] operator="instanceof"
              left: Identifier[501,506] name="error"
              right: Identifier[518,527] name="TypeError"
  body[7]: TryStatement[532,658]
    block: BlockStatement[536,598]
      body: ExpressionStatement[539,596]
        expression: CallExpression[539,595]
          callee: FunctionExpression[540,592]
            body: BlockStatement[552,592]
              body[0]: ExpressionStatement[556,569] directive="use strict"
                expression: Literal[556,568] value="use strict" raw="\"use strict\""
              body[1]: ExpressionStatement[572,589]
                expression: AssignmentExpression[572,588] operator="="
                  left: MemberExpression[572,582]
                    object: Literal[572,575] raw="/a/"
                    property: Identifier[576,582] name="source"
                  right: Literal[585,588] value="b" raw="\"b\""
    handler: CatchClause[599,658]
      param: Identifier[606,611] name="error"
      body: BlockStatement[613,658]
        body: ExpressionStatement[616,656]
          expression: CallExpression[616,655]
            callee: MemberExpression[616,627]
              object: Identifier[616,623] name="console"
              property: Identifier[624,627] name="log"
            arguments: BinaryExpression[628,654] operator="instanceof"
              left: Identifier[628,633] name="error"
              right: Identifier[645,654] name="TypeError"
  body[8]: TryStatement[659,744]
    block: BlockStatement[663,683]
      body: ExpressionStatement[666,681]
        expression: AssignmentExpression[666,680] operator="="
          left: MemberExpression[666,675]
            object: ArrayExpression[666,668]
            property: Identifier[669,675] name="length"
          right: UnaryExpression[678,680] prefix operator="-"
            argument: Literal[679,680] value=1 raw="1"
    handler: CatchClause[684,744]
      param: Identifier[691,696] name="error"
      body: BlockStatement[698,744]
        body: ExpressionStatement[701,742]
          expression: CallExpression[701,741]
            callee: MemberExpression[701,712]
              object: Identifier[701,708] name="console"
              property: Identifier[709,712] name="log"
            arguments: BinaryExpression[713,740] operator="instanceof"
              left: Identifier[713,718] name="error"
              right: Identifier[730,740] name="RangeError"
  body[9]: VariableDeclaration[745,760] kind="var"
    declarations: VariableDeclarator[749,759]
      id: Identifier[749,754] name="proto"
      init: ObjectExpression[757,759]
  body[10]: ExpressionStatement[761,784]
    expression: AssignmentExpression[761,783] operator="="
      left: MemberExpression[761,775]
        object: ObjectExpression[762,764]
        property: Identifier[766,775] name="__proto__"
      right: Identifier[778,783] name="proto"
  body[11]: ExpressionStatement[785,811]
    expression: CallExpression[785,810]
      callee: MemberExpression[785,796]
        object: Identifier[785,792] name="console"
        property: Identifier[793,796] name="log"
      arguments: UnaryExpression[797,809] prefix operator="typeof"
        argument: Identifier[804,809] name="proto"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function Simulator() {
  /abc/.index = 1, this.parts = [];
}
console.log((new Simulator).parts.length);
(function() {}).prototype.destroy = log.push("prototype");
[1][0] = log.push("element");
console.log(log.join());
try {
  (
    function() {
      "use strict";
      "abc".b = "g";
    }
  )();
} catch (error) {
  console.log(error instanceof TypeError);
}
try {
  (
    function() {
      "use strict";
      /a/.source = "b";
    }
  )();
} catch (error) {
  console.log(error instanceof TypeError);
}
try {
  [].length = -1;
} catch (error) {
  console.log(error instanceof RangeError);
}
var proto = {};
({}).__proto__ = proto;
console.log(typeof proto);
```

## prints {"mode":"minify"}: code

```
var log=[];function Simulator(){/abc/.index=1,this.parts=[]}console.log((new Simulator).parts.length);(function(){}).prototype.destroy=log.push("prototype");[1][0]=log.push("element");console.log(log.join());try{(function(){"use strict";"abc".b="g"})()}catch(error){console.log(error instanceof TypeError)}try{(function(){"use strict";/a/.source="b"})()}catch(error){console.log(error instanceof TypeError)}try{[].length=-1}catch(error){console.log(error instanceof RangeError)}var proto={};({}).__proto__=proto;console.log(typeof proto);
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
var o=[];console.log((new function(){this.parts=[]}).parts.length),o.push("prototype"),o.push("element"),console.log(o.join());try{(function(){"use strict";"abc".b="g"})()}catch(o){console.log(o instanceof TypeError)}try{(function(){"use strict";/a/.source="b"})()}catch(o){console.log(o instanceof TypeError)}try{[].length=-1}catch(o){console.log(o instanceof RangeError)}var r={};({}).__proto__=r;console.log("object");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function Simulator(){this.parts=[]}console.log((new Simulator).parts.length),log.push("prototype"),log.push("element"),console.log(log.join());try{(function(){"use strict";"abc".b="g"})()}catch(error){console.log(error instanceof TypeError)}try{(function(){"use strict";/a/.source="b"})()}catch(error){console.log(error instanceof TypeError)}try{[].length=-1}catch(error){console.log(error instanceof RangeError)}var proto={};({}).__proto__=proto;console.log(typeof proto);
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
var log=[];function Simulator(){this.parts=[]}console.log((new Simulator).parts.length),log.push("prototype"),log.push("element"),console.log(log.join());try{(function(){"use strict";"abc".b="g"})()}catch(error){console.log(error instanceof TypeError)}try{(function(){"use strict";/a/.source="b"})()}catch(error){console.log(error instanceof TypeError)}try{[].length=-1}catch(error){console.log(error instanceof RangeError)}var proto={};({}).__proto__=proto;console.log("object");
```

## prints {"mode":"copy"}: code

```
// A write to a value made where it is written, which nothing else reads,
// runs only what it writes.
var log = [];
function Simulator() {
	/abc/.index = 1, (this.parts = []);
}
console.log(new Simulator().parts.length);
(function () {}).prototype.destroy = log.push("prototype");
[1][0] = log.push("element");
console.log(log.join());
// A write a getter, a strict primitive or the chain may answer stays.
try {
	(function () {
		"use strict";
		"abc".b = "g";
	})();
} catch (error) {
	console.log(error instanceof TypeError);
}
try {
	(function () {
		"use strict";
		/a/.source = "b";
	})();
} catch (error) {
	console.log(error instanceof TypeError);
}
try {
	[].length = -1;
} catch (error) {
	console.log(error instanceof RangeError);
}
var proto = {};
({}).__proto__ = proto;
console.log(typeof proto);

```
