## tokenizes: tokens

```
name[0,10] .[10,11] name[11,26] =[27,28] function[29,37] ([38,39] name[39,46] )[46,47] {[48,49] name[51,61] .[61,62] name[62,69] =[70,71] name[72,79] ;[79,80] var[82,85] name[86,91] =[92,93] num[94,95] ;[95,96] return[98,104] ([105,106] name[106,111] _=[112,114] ++/--[115,117] name[117,127] .[127,128] name[128,135] )[135,136] ;[136,137] }[138,139] ;[139,140] name[141,151] .[151,152] name[152,162] =[163,164] function[165,173] ([174,175] name[175,180] )[180,181] {[182,183] name[185,192] .[192,193] name[193,196] ([196,197] name[197,202] )[202,203] ;[203,204] return[206,212] name[213,218] ;[218,219] }[220,221] ;[221,222] name[223,233] .[233,234] name[234,247] =[248,249] function[250,258] ([259,260] name[260,265] )[265,266] {[267,268] var[270,273] name[274,279] =[280,281] num[282,283] ;[283,284] return[286,292] name[293,303] .[303,304] name[304,314] ([314,315] ([315,316] name[316,321] _=[322,324] name[325,330] )[330,331] )[331,332] ;[332,333] }[334,335] ;[335,336] name[337,347] .[347,348] name[348,357] =[358,359] function[360,368] ([369,370] )[370,371] {[372,373] name[375,385] .[385,386] name[386,395] =[396,397] ([398,399] )[399,400] =>[401,403] name[404,409] ;[409,410] var[412,415] name[416,421] =[422,423] num[424,425] ;[425,426] return[428,434] name[435,445] .[445,446] name[446,456] ([456,457] ([457,458] name[458,463] _=[464,466] num[467,468] )[468,469] )[469,470] ;[470,471] }[472,473] ;[473,474] name[476,483] .[483,484] name[484,487] ([487,488] name[488,498] .[498,499] name[499,514] ([514,515] num[515,516] )[516,517] )[517,518] ;[518,519] name[520,527] .[527,528] name[528,531] ([531,532] name[532,542] .[542,543] name[543,556] ([556,557] string[557,560|558,559]="3" )[560,561] )[561,562] ;[562,563] name[564,571] .[571,572] name[572,575] ([575,576] name[576,586] .[586,587] name[587,596] ([596,597] )[597,598] ,[598,599] name[600,610] .[610,611] name[611,620] ([620,621] )[621,622] )[622,623] ;[623,624] end=625
```

## parses: tree

```
Program[0,625] sourceType="module"
  body[0]: ExpressionStatement[0,140]
    expression: AssignmentExpression[0,139] operator="="
      left: MemberExpression[0,26]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,26] name="addBeforeReturn"
      right: FunctionExpression[29,139]
        params: Identifier[39,46] name="counter"
        body: BlockStatement[48,139]
          body[0]: ExpressionStatement[51,80]
            expression: AssignmentExpression[51,79] operator="="
              left: MemberExpression[51,69]
                object: Identifier[51,61] name="globalThis"
                property: Identifier[62,69] name="counter"
              right: Identifier[72,79] name="counter"
          body[1]: VariableDeclaration[82,96] kind="var"
            declarations: VariableDeclarator[86,95]
              id: Identifier[86,91] name="value"
              init: Literal[94,95] value=5 raw="5"
          body[2]: ReturnStatement[98,137]
            argument: AssignmentExpression[106,135] operator="+="
              left: Identifier[106,111] name="value"
              right: UpdateExpression[115,135] prefix operator="--"
                argument: MemberExpression[117,135]
                  object: Identifier[117,127] name="globalThis"
                  property: Identifier[128,135] name="counter"
  body[1]: ExpressionStatement[141,222]
    expression: AssignmentExpression[141,221] operator="="
      left: MemberExpression[141,162]
        object: Identifier[141,151] name="globalThis"
        property: Identifier[152,162] name="logUpdated"
      right: FunctionExpression[165,221]
        params: Identifier[175,180] name="value"
        body: BlockStatement[182,221]
          body[0]: ExpressionStatement[185,204]
            expression: CallExpression[185,203]
              callee: MemberExpression[185,196]
                object: Identifier[185,192] name="console"
                property: Identifier[193,196] name="log"
              arguments: Identifier[197,202] name="value"
          body[1]: ReturnStatement[206,219]
            argument: Identifier[213,218] name="value"
  body[2]: ExpressionStatement[223,336]
    expression: AssignmentExpression[223,335] operator="="
      left: MemberExpression[223,247]
        object: Identifier[223,233] name="globalThis"
        property: Identifier[234,247] name="addBeforeCall"
      right: FunctionExpression[250,335]
        params: Identifier[260,265] name="input"
        body: BlockStatement[267,335]
          body[0]: VariableDeclaration[270,284] kind="var"
            declarations: VariableDeclarator[274,283]
              id: Identifier[274,279] name="value"
              init: Literal[282,283] value=2 raw="2"
          body[1]: ReturnStatement[286,333]
            argument: CallExpression[293,332]
              callee: MemberExpression[293,314]
                object: Identifier[293,303] name="globalThis"
                property: Identifier[304,314] name="logUpdated"
              arguments: AssignmentExpression[316,330] operator="+="
                left: Identifier[316,321] name="value"
                right: Identifier[325,330] name="input"
  body[3]: ExpressionStatement[337,474]
    expression: AssignmentExpression[337,473] operator="="
      left: MemberExpression[337,357]
        object: Identifier[337,347] name="globalThis"
        property: Identifier[348,357] name="keepWrite"
      right: FunctionExpression[360,473]
        body: BlockStatement[372,473]
          body[0]: ExpressionStatement[375,410]
            expression: AssignmentExpression[375,409] operator="="
              left: MemberExpression[375,395]
                object: Identifier[375,385] name="globalThis"
                property: Identifier[386,395] name="readAfter"
              right: ArrowFunctionExpression[398,409] expression
                body: Identifier[404,409] name="value"
          body[1]: VariableDeclaration[412,426] kind="var"
            declarations: VariableDeclarator[416,425]
              id: Identifier[416,421] name="value"
              init: Literal[424,425] value=2 raw="2"
          body[2]: ReturnStatement[428,471]
            argument: CallExpression[435,470]
              callee: MemberExpression[435,456]
                object: Identifier[435,445] name="globalThis"
                property: Identifier[446,456] name="logUpdated"
              arguments: AssignmentExpression[458,468] operator="+="
                left: Identifier[458,463] name="value"
                right: Literal[467,468] value=3 raw="3"
  body[4]: ExpressionStatement[476,519]
    expression: CallExpression[476,518]
      callee: MemberExpression[476,487]
        object: Identifier[476,483] name="console"
        property: Identifier[484,487] name="log"
      arguments: CallExpression[488,517]
        callee: MemberExpression[488,514]
          object: Identifier[488,498] name="globalThis"
          property: Identifier[499,514] name="addBeforeReturn"
        arguments: Literal[515,516] value=3 raw="3"
  body[5]: ExpressionStatement[520,563]
    expression: CallExpression[520,562]
      callee: MemberExpression[520,531]
        object: Identifier[520,527] name="console"
        property: Identifier[528,531] name="log"
      arguments: CallExpression[532,561]
        callee: MemberExpression[532,556]
          object: Identifier[532,542] name="globalThis"
          property: Identifier[543,556] name="addBeforeCall"
        arguments: Literal[557,560] value="3" raw="\"3\""
  body[6]: ExpressionStatement[564,624]
    expression: CallExpression[564,623]
      callee: MemberExpression[564,575]
        object: Identifier[564,571] name="console"
        property: Identifier[572,575] name="log"
      arguments[0]: CallExpression[576,598]
        callee: MemberExpression[576,596]
          object: Identifier[576,586] name="globalThis"
          property: Identifier[587,596] name="keepWrite"
      arguments[1]: CallExpression[600,622]
        callee: MemberExpression[600,620]
          object: Identifier[600,610] name="globalThis"
          property: Identifier[611,620] name="readAfter"
```

## prints {"mode":"beautify"}: code

```
globalThis.addBeforeReturn =
  function(counter) {
    globalThis.counter = counter;
    var value = 5;
    return value += --globalThis.counter;
  };
globalThis.logUpdated =
  function(value) {
    console.log(value);
    return value;
  };
globalThis.addBeforeCall =
  function(input) {
    var value = 2;
    return globalThis.logUpdated(value += input);
  };
globalThis.keepWrite =
  function() {
    globalThis.readAfter = () => value;
    var value = 2;
    return globalThis.logUpdated(value += 3);
  };
console.log(globalThis.addBeforeReturn(3));
console.log(globalThis.addBeforeCall("3"));
console.log(globalThis.keepWrite(), globalThis.readAfter());
```

## prints {"mode":"minify"}: code

```
globalThis.addBeforeReturn=function(counter){globalThis.counter=counter;var value=5;return value+=--globalThis.counter};globalThis.logUpdated=function(value){console.log(value);return value};globalThis.addBeforeCall=function(input){var value=2;return globalThis.logUpdated(value+=input)};globalThis.keepWrite=function(){globalThis.readAfter=()=>value;var value=2;return globalThis.logUpdated(value+=3)};console.log(globalThis.addBeforeReturn(3));console.log(globalThis.addBeforeCall("3"));console.log(globalThis.keepWrite(),globalThis.readAfter());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
globalThis.addBeforeReturn=function(counter){return globalThis.counter=counter,5+--globalThis.counter},globalThis.logUpdated=function(value){return console.log(value),value},globalThis.addBeforeCall=function(input){return globalThis.logUpdated(2+input)},globalThis.keepWrite=function(){globalThis.readAfter=()=>value;var value=2;return globalThis.logUpdated(value+=3)},console.log(globalThis.addBeforeReturn(3)),console.log(globalThis.addBeforeCall("3")),console.log(globalThis.keepWrite(),globalThis.readAfter());
```

## prints {"mode":"copy"}: code

```
globalThis.addBeforeReturn = function (counter) {
	globalThis.counter = counter;
	var value = 5;
	return (value += --globalThis.counter);
};
globalThis.logUpdated = function (value) {
	console.log(value);
	return value;
};
globalThis.addBeforeCall = function (input) {
	var value = 2;
	return globalThis.logUpdated((value += input));
};
globalThis.keepWrite = function () {
	globalThis.readAfter = () => value;
	var value = 2;
	return globalThis.logUpdated((value += 3));
};

console.log(globalThis.addBeforeReturn(3));
console.log(globalThis.addBeforeCall("3"));
console.log(globalThis.keepWrite(), globalThis.readAfter());

```
