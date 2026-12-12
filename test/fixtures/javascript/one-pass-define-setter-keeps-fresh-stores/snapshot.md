## tokenizes: tokens

```
comment[0,76|2,76|0,2]// comment[77,117|79,117|77,79]// name[118,124] .[124,125] name[125,134] .[134,135] name[135,151] ([151,152] string[152,158|153,157]="seen" ,[158,159] function[160,168] ([169,170] name[170,175] )[175,176] {[177,178] name[180,187] .[187,188] name[188,191] ([191,192] string[192,197|193,196]="set" ,[197,198] name[199,204] )[204,205] ;[205,206] }[207,208] )[208,209] ;[209,210] ([211,212] {[212,213] }[213,214] )[214,215] .[215,216] name[216,220] =[221,222] num[223,224] ;[224,225] [[226,227] ][227,228] .[228,229] name[229,233] =[234,235] num[236,237] ;[237,238] ([239,240] function[240,248] ([249,250] )[250,251] {[252,253] }[253,254] )[254,255] .[255,256] name[256,265] .[265,266] name[266,270] =[271,272] num[273,274] ;[274,275] name[276,283] .[283,284] name[284,287] ([287,288] ([288,289] {[289,290] }[290,291] .[291,292] name[292,296] =[297,298] num[299,300] ,[300,301] num[302,303] )[303,304] )[304,305] ;[305,306] ([307,308] {[308,309] }[309,310] )[310,311] .[311,312] name[312,317] =[318,319] num[320,321] ;[321,322] name[323,330] .[330,331] name[331,334] ([334,335] string[335,341|336,340]="done" )[341,342] ;[342,343] end=344
```

## parses: tree

```
Program[0,344] sourceType="module"
  body[0]: ExpressionStatement[118,210]
    expression: CallExpression[118,209]
      callee: MemberExpression[118,151]
        object: MemberExpression[118,134]
          object: Identifier[118,124] name="Object"
          property: Identifier[125,134] name="prototype"
        property: Identifier[135,151] name="__defineSetter__"
      arguments[0]: Literal[152,158] value="seen" raw="\"seen\""
      arguments[1]: FunctionExpression[160,208]
        params: Identifier[170,175] name="value"
        body: BlockStatement[177,208]
          body: ExpressionStatement[180,206]
            expression: CallExpression[180,205]
              callee: MemberExpression[180,191]
                object: Identifier[180,187] name="console"
                property: Identifier[188,191] name="log"
              arguments[0]: Literal[192,197] value="set" raw="\"set\""
              arguments[1]: Identifier[199,204] name="value"
  body[1]: ExpressionStatement[211,225]
    expression: AssignmentExpression[211,224] operator="="
      left: MemberExpression[211,220]
        object: ObjectExpression[212,214]
        property: Identifier[216,220] name="seen"
      right: Literal[223,224] value=1 raw="1"
  body[2]: ExpressionStatement[226,238]
    expression: AssignmentExpression[226,237] operator="="
      left: MemberExpression[226,233]
        object: ArrayExpression[226,228]
        property: Identifier[229,233] name="seen"
      right: Literal[236,237] value=2 raw="2"
  body[3]: ExpressionStatement[239,275]
    expression: AssignmentExpression[239,274] operator="="
      left: MemberExpression[239,270]
        object: MemberExpression[239,265]
          object: FunctionExpression[240,254]
            body: BlockStatement[252,254]
          property: Identifier[256,265] name="prototype"
        property: Identifier[266,270] name="seen"
      right: Literal[273,274] value=3 raw="3"
  body[4]: ExpressionStatement[276,306]
    expression: CallExpression[276,305]
      callee: MemberExpression[276,287]
        object: Identifier[276,283] name="console"
        property: Identifier[284,287] name="log"
      arguments: SequenceExpression[289,303]
        expressions[0]: AssignmentExpression[289,300] operator="="
          left: MemberExpression[289,296]
            object: ObjectExpression[289,291]
            property: Identifier[292,296] name="seen"
          right: Literal[299,300] value=4 raw="4"
        expressions[1]: Literal[302,303] value=5 raw="5"
  body[5]: ExpressionStatement[307,322]
    expression: AssignmentExpression[307,321] operator="="
      left: MemberExpression[307,317]
        object: ObjectExpression[308,310]
        property: Identifier[312,317] name="other"
      right: Literal[320,321] value=6 raw="6"
  body[6]: ExpressionStatement[323,343]
    expression: CallExpression[323,342]
      callee: MemberExpression[323,334]
        object: Identifier[323,330] name="console"
        property: Identifier[331,334] name="log"
      arguments: Literal[335,341] value="done" raw="\"done\""
```

## prints {"mode":"beautify"}: code

```
Object.prototype.__defineSetter__(
  "seen",
  function(value) {
    console.log("set", value);
  }
);
({}).seen = 1;
[].seen = 2;
(function() {}).prototype.seen = 3;
console.log(({}.seen = 4, 5));
({}).other = 6;
console.log("done");
```

## prints {"mode":"minify"}: code

```
Object.prototype.__defineSetter__("seen",function(value){console.log("set",value)});({}).seen=1;[].seen=2;(function(){}).prototype.seen=3;console.log(({}.seen=4,5));({}).other=6;console.log("done");
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
Object.prototype.__defineSetter__("seen",function(value){console.log("set",value)}),{}.seen=1,[].seen=2,function(){}.prototype.seen=3,console.log(({}.seen=4,5)),{}.other=6,console.log("done");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Object.prototype.__defineSetter__("seen",function(value){console.log("set",value)}),{}.seen=1,[].seen=2,function(){}.prototype.seen=3,console.log(({}.seen=4,5)),{}.other=6,console.log("done");
```

## prints {"mode":"copy"}: code

```
// A setter `__defineSetter__` puts on `Object.prototype` runs on each store
// to a fresh literal, which then stays.
Object.prototype.__defineSetter__("seen", function (value) {
	console.log("set", value);
});
({}).seen = 1;
[].seen = 2;
(function () {}).prototype.seen = 3;
console.log(({}.seen = 4, 5));
({}).other = 6;
console.log("done");

```
