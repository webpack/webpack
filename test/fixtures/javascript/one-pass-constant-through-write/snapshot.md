## tokenizes: tokens

```
comment[0,74|2,74|0,2]// comment[75,116|77,116|75,77]// var[117,120] name[121,124] =[125,126] [[127,128] ][128,129] ;[129,130] var[131,134] name[135,140] ,[140,141] name[143,149] =[150,151] ([152,153] name[153,158] =[159,160] string[161,167|162,166]="PASS" )[167,168] ;[168,169] name[170,173] .[173,174] name[174,178] ([178,179] name[179,185] )[185,186] ;[186,187] var[188,191] name[192,198] ;[198,199] var[200,203] name[204,208] =[209,210] ([211,212] name[212,218] =[219,220] num[221,222] )[222,223] ;[223,224] name[225,228] .[228,229] name[229,233] ([233,234] name[234,238] )[238,239] ;[239,240] comment[241,307|243,307|241,243]// var[308,311] name[312,316] ,[316,317] name[319,324] =[325,326] ([327,328] name[328,332] =[333,334] num[335,336] )[336,337] ;[337,338] name[339,342] .[342,343] name[343,347] ([347,348] name[348,353] ,[353,354] name[355,359] )[359,360] ;[360,361] var[362,365] name[366,372] =[373,374] {[375,376] }[376,377] ;[377,378] var[379,382] name[383,389] =[390,391] ([392,393] name[393,399] .[399,400] name[400,405] =[406,407] num[408,409] )[409,410] ;[410,411] name[412,415] .[415,416] name[416,420] ([420,421] name[421,427] ,[427,428] name[429,435] .[435,436] name[436,441] )[441,442] ;[442,443] var[444,447] name[448,453] ,[453,454] name[456,460] =[461,462] ([463,464] name[464,469] =[470,471] num[472,473] )[473,474] ;[474,475] name[476,481] ++/--[481,483] ;[483,484] name[485,488] .[488,489] name[489,493] ([493,494] name[494,498] )[498,499] ;[499,500] ([501,502] function[502,510] ([511,512] )[512,513] {[514,515] string[517,529|518,528]="use strict" ;[529,530] var[532,535] name[536,541] ,[541,542] name[545,550] =[551,552] ([553,554] name[554,559] =[560,561] num[562,563] )[563,564] ;[564,565] name[567,570] .[570,571] name[571,575] ([575,576] name[576,581] )[581,582] ;[582,583] }[584,585] )[585,586] ([586,587] )[587,588] ;[588,589] name[590,597] .[597,598] name[598,601] ([601,602] name[602,605] .[605,606] name[606,610] ([610,611] )[611,612] )[612,613] ;[613,614] end=615
```

## parses: tree

```
Program[0,615] sourceType="module"
  body[0]: VariableDeclaration[117,130] kind="var"
    declarations: VariableDeclarator[121,129]
      id: Identifier[121,124] name="log"
      init: ArrayExpression[127,129]
  body[1]: VariableDeclaration[131,169] kind="var"
    declarations[0]: VariableDeclarator[135,140]
      id: Identifier[135,140] name="first"
    declarations[1]: VariableDeclarator[143,168]
      id: Identifier[143,149] name="second"
      init: AssignmentExpression[153,167] operator="="
        left: Identifier[153,158] name="first"
        right: Literal[161,167] value="PASS" raw="\"PASS\""
  body[2]: ExpressionStatement[170,187]
    expression: CallExpression[170,186]
      callee: MemberExpression[170,178]
        object: Identifier[170,173] name="log"
        property: Identifier[174,178] name="push"
      arguments: Identifier[179,185] name="second"
  body[3]: VariableDeclaration[188,199] kind="var"
    declarations: VariableDeclarator[192,198]
      id: Identifier[192,198] name="unread"
  body[4]: VariableDeclaration[200,224] kind="var"
    declarations: VariableDeclarator[204,223]
      id: Identifier[204,208] name="both"
      init: AssignmentExpression[212,222] operator="="
        left: Identifier[212,218] name="unread"
        right: Literal[221,222] value=1 raw="1"
  body[5]: ExpressionStatement[225,240]
    expression: CallExpression[225,239]
      callee: MemberExpression[225,233]
        object: Identifier[225,228] name="log"
        property: Identifier[229,233] name="push"
      arguments: Identifier[234,238] name="both"
  body[6]: VariableDeclaration[308,338] kind="var"
    declarations[0]: VariableDeclarator[312,316]
      id: Identifier[312,316] name="read"
    declarations[1]: VariableDeclarator[319,337]
      id: Identifier[319,324] name="other"
      init: AssignmentExpression[328,336] operator="="
        left: Identifier[328,332] name="read"
        right: Literal[335,336] value=2 raw="2"
  body[7]: ExpressionStatement[339,361]
    expression: CallExpression[339,360]
      callee: MemberExpression[339,347]
        object: Identifier[339,342] name="log"
        property: Identifier[343,347] name="push"
      arguments[0]: Identifier[348,353] name="other"
      arguments[1]: Identifier[355,359] name="read"
  body[8]: VariableDeclaration[362,378] kind="var"
    declarations: VariableDeclarator[366,377]
      id: Identifier[366,372] name="holder"
      init: ObjectExpression[375,377]
  body[9]: VariableDeclaration[379,411] kind="var"
    declarations: VariableDeclarator[383,410]
      id: Identifier[383,389] name="member"
      init: AssignmentExpression[393,409] operator="="
        left: MemberExpression[393,405]
          object: Identifier[393,399] name="holder"
          property: Identifier[400,405] name="value"
        right: Literal[408,409] value=3 raw="3"
  body[10]: ExpressionStatement[412,443]
    expression: CallExpression[412,442]
      callee: MemberExpression[412,420]
        object: Identifier[412,415] name="log"
        property: Identifier[416,420] name="push"
      arguments[0]: Identifier[421,427] name="member"
      arguments[1]: MemberExpression[429,441]
        object: Identifier[429,435] name="holder"
        property: Identifier[436,441] name="value"
  body[11]: VariableDeclaration[444,475] kind="var"
    declarations[0]: VariableDeclarator[448,453]
      id: Identifier[448,453] name="later"
    declarations[1]: VariableDeclarator[456,474]
      id: Identifier[456,460] name="then"
      init: AssignmentExpression[464,473] operator="="
        left: Identifier[464,469] name="later"
        right: Literal[472,473] value=4 raw="4"
  body[12]: ExpressionStatement[476,484]
    expression: UpdateExpression[476,483] operator="++"
      argument: Identifier[476,481] name="later"
  body[13]: ExpressionStatement[485,500]
    expression: CallExpression[485,499]
      callee: MemberExpression[485,493]
        object: Identifier[485,488] name="log"
        property: Identifier[489,493] name="push"
      arguments: Identifier[494,498] name="then"
  body[14]: ExpressionStatement[501,589]
    expression: CallExpression[501,588]
      callee: FunctionExpression[502,585]
        body: BlockStatement[514,585]
          body[0]: ExpressionStatement[517,530] directive="use strict"
            expression: Literal[517,529] value="use strict" raw="\"use strict\""
          body[1]: VariableDeclaration[532,565] kind="var"
            declarations[0]: VariableDeclarator[536,541]
              id: Identifier[536,541] name="inner"
            declarations[1]: VariableDeclarator[545,564]
              id: Identifier[545,550] name="value"
              init: AssignmentExpression[554,563] operator="="
                left: Identifier[554,559] name="inner"
                right: Literal[562,563] value=5 raw="5"
          body[2]: ExpressionStatement[567,583]
            expression: CallExpression[567,582]
              callee: MemberExpression[567,575]
                object: Identifier[567,570] name="log"
                property: Identifier[571,575] name="push"
              arguments: Identifier[576,581] name="value"
  body[15]: ExpressionStatement[590,614]
    expression: CallExpression[590,613]
      callee: MemberExpression[590,601]
        object: Identifier[590,597] name="console"
        property: Identifier[598,601] name="log"
      arguments: CallExpression[602,612]
        callee: MemberExpression[602,610]
          object: Identifier[602,605] name="log"
          property: Identifier[606,610] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
var first, second = first = "PASS";
log.push(second);
var unread;
var both = unread = 1;
log.push(both);
var read, other = read = 2;
log.push(other, read);
var holder = {};
var member = holder.value = 3;
log.push(member, holder.value);
var later, then = later = 4;
later++;
log.push(then);
(
  function () {
    "use strict";
    var inner, value = inner = 5;
    log.push(value);
  }
)();
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];var first,second=first="PASS";log.push(second);var unread;var both=unread=1;log.push(both);var read,other=read=2;log.push(other,read);var holder={};var member=holder.value=3;log.push(member,holder.value);var later,then=later=4;later++;log.push(then);(function(){"use strict";var inner,value=inner=5;log.push(value)})();console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];log.push("PASS"),log.push(1);var other=2;log.push(other,2);var holder={},member=holder.value=3;log.push(member,holder.value),log.push(4),function(){"use strict";log.push(5)}(),console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[],first,second=first="PASS";log.push(second);var unread,both=unread=1;log.push(both);var read,other=read=2;log.push(other,read);var holder={},member=holder.value=3;log.push(member,holder.value);var later,then=later=4;later++,log.push(then),function(){"use strict";log.push(5)}(),console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
var e=[];e.push("PASS"),e.push(1);var l=2;e.push(l,2);var h={},n=h.value=3;e.push(n,h.value),e.push(4),function(){"use strict";e.push(5)}(),console.log(e.join());
```

## prints {"mode":"copy"}: code

```
// A declarator set to a write of a name only written takes the value that
// write sets, which its reads may print.
var log = [];
var first,
	second = (first = "PASS");
log.push(second);
var unread;
var both = (unread = 1);
log.push(both);
// Kept: the name written is read too, or the write sets a member.
var read,
	other = (read = 2);
log.push(other, read);
var holder = {};
var member = (holder.value = 3);
log.push(member, holder.value);
var later,
	then = (later = 4);
later++;
log.push(then);
(function () {
	"use strict";
	var inner,
		value = (inner = 5);
	log.push(value);
})();
console.log(log.join());

```
