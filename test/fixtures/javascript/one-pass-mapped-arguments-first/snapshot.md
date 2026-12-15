## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,16] )[16,17] {[18,19] ([21,22] function[22,30] ([31,32] name[32,33] )[33,34] {[35,36] name[39,46] .[46,47] name[47,50] ([50,51] name[51,52] )[52,53] ;[53,54] }[56,57] )[57,58] ([58,59] name[59,60] ,[60,61] ([62,63] name[63,72] [[72,73] num[73,74] ][74,75] =[76,77] num[78,79] )[79,80] )[80,81] ;[81,82] }[83,84] name[85,90] ([90,91] num[91,92] )[92,93] ;[93,94] function[95,103] name[104,110] ([110,111] name[111,112] )[112,113] {[114,115] string[117,129|118,128]="use strict" ;[129,130] ([132,133] function[133,141] ([142,143] name[143,144] )[144,145] {[146,147] name[150,157] .[157,158] name[158,161] ([161,162] name[162,163] )[163,164] ;[164,165] }[167,168] )[168,169] ([169,170] name[170,171] ,[171,172] ([173,174] name[174,183] [[183,184] num[184,185] ][185,186] =[187,188] num[189,190] )[190,191] )[191,192] ;[192,193] }[194,195] name[196,202] ([202,203] num[203,204] )[204,205] ;[205,206] function[207,215] name[216,221] ([221,222] name[222,223] )[223,224] {[225,226] ([228,229] function[229,237] ([238,239] name[239,240] )[240,241] {[242,243] name[246,253] .[253,254] name[254,257] ([257,258] name[258,259] )[259,260] ;[260,261] }[263,264] )[264,265] ([265,266] name[266,267] ,[267,268] name[269,276] .[276,277] name[277,280] ([280,281] num[281,282] )[282,283] )[283,284] ;[284,285] }[286,287] name[288,293] ([293,294] num[294,295] )[295,296] ;[296,297] end=298
```

## parses: tree

```
Program[0,298] sourceType="module"
  body[0]: FunctionDeclaration[0,84]
    id: Identifier[9,14] name="outer"
    params: Identifier[15,16] name="p"
    body: BlockStatement[18,84]
      body: ExpressionStatement[21,82]
        expression: CallExpression[21,81]
          callee: FunctionExpression[22,57]
            params: Identifier[32,33] name="x"
            body: BlockStatement[35,57]
              body: ExpressionStatement[39,54]
                expression: CallExpression[39,53]
                  callee: MemberExpression[39,50]
                    object: Identifier[39,46] name="console"
                    property: Identifier[47,50] name="log"
                  arguments: Identifier[51,52] name="x"
          arguments[0]: Identifier[59,60] name="p"
          arguments[1]: AssignmentExpression[63,79] operator="="
            left: MemberExpression[63,75] computed
              object: Identifier[63,72] name="arguments"
              property: Literal[73,74] value=0 raw="0"
            right: Literal[78,79] value=2 raw="2"
  body[1]: ExpressionStatement[85,94]
    expression: CallExpression[85,93]
      callee: Identifier[85,90] name="outer"
      arguments: Literal[91,92] value=1 raw="1"
  body[2]: FunctionDeclaration[95,195]
    id: Identifier[104,110] name="strict"
    params: Identifier[111,112] name="p"
    body: BlockStatement[114,195]
      body[0]: ExpressionStatement[117,130] directive="use strict"
        expression: Literal[117,129] value="use strict" raw="\"use strict\""
      body[1]: ExpressionStatement[132,193]
        expression: CallExpression[132,192]
          callee: FunctionExpression[133,168]
            params: Identifier[143,144] name="x"
            body: BlockStatement[146,168]
              body: ExpressionStatement[150,165]
                expression: CallExpression[150,164]
                  callee: MemberExpression[150,161]
                    object: Identifier[150,157] name="console"
                    property: Identifier[158,161] name="log"
                  arguments: Identifier[162,163] name="x"
          arguments[0]: Identifier[170,171] name="p"
          arguments[1]: AssignmentExpression[174,190] operator="="
            left: MemberExpression[174,186] computed
              object: Identifier[174,183] name="arguments"
              property: Literal[184,185] value=0 raw="0"
            right: Literal[189,190] value=2 raw="2"
  body[3]: ExpressionStatement[196,206]
    expression: CallExpression[196,205]
      callee: Identifier[196,202] name="strict"
      arguments: Literal[203,204] value=3 raw="3"
  body[4]: FunctionDeclaration[207,287]
    id: Identifier[216,221] name="plain"
    params: Identifier[222,223] name="p"
    body: BlockStatement[225,287]
      body: ExpressionStatement[228,285]
        expression: CallExpression[228,284]
          callee: FunctionExpression[229,264]
            params: Identifier[239,240] name="x"
            body: BlockStatement[242,264]
              body: ExpressionStatement[246,261]
                expression: CallExpression[246,260]
                  callee: MemberExpression[246,257]
                    object: Identifier[246,253] name="console"
                    property: Identifier[254,257] name="log"
                  arguments: Identifier[258,259] name="x"
          arguments[0]: Identifier[266,267] name="p"
          arguments[1]: CallExpression[269,283]
            callee: MemberExpression[269,280]
              object: Identifier[269,276] name="console"
              property: Identifier[277,280] name="log"
            arguments: Literal[281,282] value=4 raw="4"
  body[5]: ExpressionStatement[288,297]
    expression: CallExpression[288,296]
      callee: Identifier[288,293] name="plain"
      arguments: Literal[294,295] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
function outer(p) {
  (
    function(x) {
      console.log(x);
    }
  )(p, arguments[0] = 2);
}
outer(1);
function strict(p) {
  "use strict";
  (
    function(x) {
      console.log(x);
    }
  )(p, arguments[0] = 2);
}
strict(3);
function plain(p) {
  (
    function(x) {
      console.log(x);
    }
  )(p, console.log(4));
}
plain(5);
```

## prints {"mode":"minify"}: code

```
function outer(p){(function(x){console.log(x)})(p,arguments[0]=2)}outer(1);function strict(p){"use strict";(function(x){console.log(x)})(p,arguments[0]=2)}strict(3);function plain(p){(function(x){console.log(x)})(p,console.log(4))}plain(5);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
(function(p){(function(x){console.log(x)})(p,arguments[0]=2)})(1);(function(p){"use strict";arguments[0]=2,console.log(p)})(3);console.log(4),console.log(5);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function outer(p){(function(x){console.log(x)})(p,arguments[0]=2)}outer(1);function strict(p){"use strict";arguments[0]=2,console.log(p)}strict(3);function plain(p){console.log(4),console.log(p)}plain(5);
```

## prints {"mode":"copy"}: code

```
function outer(p) {
	(function (x) {
		console.log(x);
	})(p, (arguments[0] = 2));
}
outer(1);
function strict(p) {
	"use strict";
	(function (x) {
		console.log(x);
	})(p, (arguments[0] = 2));
}
strict(3);
function plain(p) {
	(function (x) {
		console.log(x);
	})(p, console.log(4));
}
plain(5);

```
