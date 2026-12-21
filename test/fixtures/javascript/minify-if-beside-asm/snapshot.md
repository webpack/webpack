## tokenizes: tokens

```
comment[0,75|2,75|0,2]// name[76,86] .[86,87] name[87,92] =[93,94] function[95,103] ([104,105] name[105,106] )[106,107] {[108,109] if[111,113] ([114,115] name[115,116] )[116,117] name[118,125] .[125,126] name[126,129] ([129,130] string[130,137|131,136]="guard" )[137,138] ;[138,139] }[140,141] ;[141,142] name[143,153] .[153,154] name[154,160] =[161,162] function[163,171] ([172,173] name[173,174] ,[174,175] name[176,177] )[177,178] {[179,180] string[182,191|183,190]="use asm" ;[191,192] if[194,196] ([197,198] name[198,199] )[199,200] if[203,205] ([206,207] !/~[207,208] name[208,209] )[209,210] name[211,221] .[221,222] name[222,227] =[228,229] name[230,231] ;[231,232] else[235,239] {[240,241] name[245,255] .[255,256] name[256,261] =[262,263] name[264,265] ;[265,266] name[270,280] .[280,281] name[281,287] =[288,289] name[290,291] ;[291,292] }[295,296] return[298,304] name[305,315] .[315,316] name[316,321] ;[321,322] }[323,324] ;[324,325] name[326,336] .[336,337] name[337,342] ([342,343] num[343,344] )[344,345] ;[345,346] name[347,354] .[354,355] name[355,358] ([358,359] name[361,371] .[371,372] name[372,378] ([378,379] num[379,380] ,[380,381] num[382,383] )[383,384] ,[384,385] name[387,397] .[397,398] name[398,404] ,[404,405] name[407,417] .[417,418] name[418,424] ([424,425] num[425,426] ,[426,427] num[428,429] )[429,430] ,[430,431] name[433,443] .[443,444] name[444,450] )[451,452] ;[452,453] end=454
```

## parses: tree

```
Program[0,454] sourceType="module"
  body[0]: ExpressionStatement[76,142]
    expression: AssignmentExpression[76,141] operator="="
      left: MemberExpression[76,92]
        object: Identifier[76,86] name="globalThis"
        property: Identifier[87,92] name="guard"
      right: FunctionExpression[95,141]
        params: Identifier[105,106] name="x"
        body: BlockStatement[108,141]
          body: IfStatement[111,139]
            test: Identifier[115,116] name="x"
            consequent: ExpressionStatement[118,139]
              expression: CallExpression[118,138]
                callee: MemberExpression[118,129]
                  object: Identifier[118,125] name="console"
                  property: Identifier[126,129] name="log"
                arguments: Literal[130,137] value="guard" raw="\"guard\""
  body[1]: ExpressionStatement[143,325]
    expression: AssignmentExpression[143,324] operator="="
      left: MemberExpression[143,160]
        object: Identifier[143,153] name="globalThis"
        property: Identifier[154,160] name="choose"
      right: FunctionExpression[163,324]
        params[0]: Identifier[173,174] name="g"
        params[1]: Identifier[176,177] name="b"
        body: BlockStatement[179,324]
          body[0]: ExpressionStatement[182,192] directive="use asm"
            expression: Literal[182,191] value="use asm" raw="\"use asm\""
          body[1]: IfStatement[194,296]
            test: Identifier[198,199] name="b"
            consequent: IfStatement[203,296]
              test: UnaryExpression[207,209] prefix operator="!"
                argument: Identifier[208,209] name="g"
              consequent: ExpressionStatement[211,232]
                expression: AssignmentExpression[211,231] operator="="
                  left: MemberExpression[211,227]
                    object: Identifier[211,221] name="globalThis"
                    property: Identifier[222,227] name="first"
                  right: Identifier[230,231] name="b"
              alternate: BlockStatement[240,296]
                body[0]: ExpressionStatement[245,266]
                  expression: AssignmentExpression[245,265] operator="="
                    left: MemberExpression[245,261]
                      object: Identifier[245,255] name="globalThis"
                      property: Identifier[256,261] name="first"
                    right: Identifier[264,265] name="g"
                body[1]: ExpressionStatement[270,292]
                  expression: AssignmentExpression[270,291] operator="="
                    left: MemberExpression[270,287]
                      object: Identifier[270,280] name="globalThis"
                      property: Identifier[281,287] name="second"
                    right: Identifier[290,291] name="b"
          body[2]: ReturnStatement[298,322]
            argument: MemberExpression[305,321]
              object: Identifier[305,315] name="globalThis"
              property: Identifier[316,321] name="first"
  body[2]: ExpressionStatement[326,346]
    expression: CallExpression[326,345]
      callee: MemberExpression[326,342]
        object: Identifier[326,336] name="globalThis"
        property: Identifier[337,342] name="guard"
      arguments: Literal[343,344] value=1 raw="1"
  body[3]: ExpressionStatement[347,453]
    expression: CallExpression[347,452]
      callee: MemberExpression[347,358]
        object: Identifier[347,354] name="console"
        property: Identifier[355,358] name="log"
      arguments[0]: CallExpression[361,384]
        callee: MemberExpression[361,378]
          object: Identifier[361,371] name="globalThis"
          property: Identifier[372,378] name="choose"
        arguments[0]: Literal[379,380] value=0 raw="0"
        arguments[1]: Literal[382,383] value=2 raw="2"
      arguments[1]: MemberExpression[387,404]
        object: Identifier[387,397] name="globalThis"
        property: Identifier[398,404] name="second"
      arguments[2]: CallExpression[407,430]
        callee: MemberExpression[407,424]
          object: Identifier[407,417] name="globalThis"
          property: Identifier[418,424] name="choose"
        arguments[0]: Literal[425,426] value=7 raw="7"
        arguments[1]: Literal[428,429] value=3 raw="3"
      arguments[3]: MemberExpression[433,450]
        object: Identifier[433,443] name="globalThis"
        property: Identifier[444,450] name="second"
```

## prints {"mode":"beautify"}: code

```
globalThis.guard = function (x) {
  if (x) console.log("guard");
};
globalThis.choose = function (g, b) {
  "use asm";
  if (b) if (!g) globalThis.first = b; else {
    globalThis.first = g;
    globalThis.second = b;
  }
  return globalThis.first;
};
globalThis.guard(1);
console.log(
  globalThis.choose(0, 2),
  globalThis.second,
  globalThis.choose(7, 3),
  globalThis.second
);
```

## prints {"mode":"minify"}: code

```
globalThis.guard=function(x){if(x)console.log("guard")};globalThis.choose=function(g,b){"use asm";if(b)if(!g)globalThis.first=b;else{globalThis.first=g;globalThis.second=b}return globalThis.first};globalThis.guard(1);console.log(globalThis.choose(0,2),globalThis.second,globalThis.choose(7,3),globalThis.second);
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":false}: code

```
globalThis.guard=function(x){x&&console.log("guard")},globalThis.choose=function(g,b){"use asm";if(b)if(g){globalThis.first=g;globalThis.second=b}else globalThis.first=b;return globalThis.first},globalThis.guard(1),console.log(globalThis.choose(0,2),globalThis.second,globalThis.choose(7,3),globalThis.second);
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{}}: code

```
globalThis.guard=function(o){o&&console.log("guard")},globalThis.choose=function(o,l){"use asm";if(l)if(o){globalThis.first=o;globalThis.second=l}else globalThis.first=l;return globalThis.first},globalThis.guard(1),console.log(globalThis.choose(0,2),globalThis.second,globalThis.choose(7,3),globalThis.second);
```

## prints {"mode":"copy"}: code

```
// Asking how this `if` prints asks the same of every other in the program.
globalThis.guard = function (x) {
	if (x) console.log("guard");
};
globalThis.choose = function (g, b) {
	"use asm";
	if (b)
		if (!g) globalThis.first = b;
		else {
			globalThis.first = g;
			globalThis.second = b;
		}
	return globalThis.first;
};
globalThis.guard(1);
console.log(
	globalThis.choose(0, 2),
	globalThis.second,
	globalThis.choose(7, 3),
	globalThis.second
);

```
