## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] var[15,18] name[19,23] ;[23,24] try[25,28] {[29,30] throw[31,36] num[37,38] ;[38,39] }[40,41] catch[42,47] ([48,49] name[49,54] )[54,55] {[56,57] var[59,62] name[63,68] =[69,70] num[71,72] ;[72,73] name[75,79] =[80,81] function[82,90] ([91,92] )[92,93] {[94,95] return[96,102] name[103,108] ;[108,109] }[110,111] ;[111,112] name[114,121] .[121,122] name[122,125] ([125,126] string[126,134|127,133]="caught" ,[134,135] name[136,141] )[141,142] ;[142,143] }[144,145] name[146,153] .[153,154] name[154,157] ([157,158] string[158,167|159,166]="outside" ,[167,168] name[169,174] ,[174,175] name[176,180] ([180,181] )[181,182] )[182,183] ;[183,184] ([185,186] function[186,194] ([195,196] name[196,201] )[201,202] {[203,204] var[206,209] name[210,214] =[215,216] function[217,225] ([226,227] )[227,228] {[229,230] return[231,237] name[238,243] ;[243,244] }[245,246] ;[246,247] name[249,253] ([253,254] string[254,265|255,264]="value = 4" )[265,266] ;[266,267] name[269,276] .[276,277] name[277,280] ([280,281] string[281,287|282,286]="eval" ,[287,288] name[289,294] ,[294,295] name[296,300] ([300,301] )[301,302] ,[302,303] name[304,313] [[313,314] num[314,315] ][315,316] )[316,317] ;[317,318] }[319,320] )[320,321] ([321,322] num[322,323] )[323,324] ;[324,325] ([326,327] function[327,335] ([336,337] )[337,338] {[339,340] var[342,345] name[346,351] =[352,353] num[354,355] ;[355,356] name[358,362] ([362,363] string[363,378|364,377]="var value = 8" )[378,379] ;[379,380] name[382,389] .[389,390] name[390,393] ([393,394] string[394,407|395,406]="declaration" ,[407,408] name[409,414] )[414,415] ;[415,416] }[417,418] )[418,419] ([419,420] )[420,421] ;[421,422] end=423
```

## parses: tree

```
Program[0,423] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="value"
      init: Literal[12,13] value=1 raw="1"
  body[1]: VariableDeclaration[15,24] kind="var"
    declarations: VariableDeclarator[19,23]
      id: Identifier[19,23] name="read"
  body[2]: TryStatement[25,145]
    block: BlockStatement[29,41]
      body: ThrowStatement[31,39]
        argument: Literal[37,38] value=2 raw="2"
    handler: CatchClause[42,145]
      param: Identifier[49,54] name="value"
      body: BlockStatement[56,145]
        body[0]: VariableDeclaration[59,73] kind="var"
          declarations: VariableDeclarator[63,72]
            id: Identifier[63,68] name="value"
            init: Literal[71,72] value=3 raw="3"
        body[1]: ExpressionStatement[75,112]
          expression: AssignmentExpression[75,111] operator="="
            left: Identifier[75,79] name="read"
            right: FunctionExpression[82,111]
              body: BlockStatement[94,111]
                body: ReturnStatement[96,109]
                  argument: Identifier[103,108] name="value"
        body[2]: ExpressionStatement[114,143]
          expression: CallExpression[114,142]
            callee: MemberExpression[114,125]
              object: Identifier[114,121] name="console"
              property: Identifier[122,125] name="log"
            arguments[0]: Literal[126,134] value="caught" raw="\"caught\""
            arguments[1]: Identifier[136,141] name="value"
  body[3]: ExpressionStatement[146,184]
    expression: CallExpression[146,183]
      callee: MemberExpression[146,157]
        object: Identifier[146,153] name="console"
        property: Identifier[154,157] name="log"
      arguments[0]: Literal[158,167] value="outside" raw="\"outside\""
      arguments[1]: Identifier[169,174] name="value"
      arguments[2]: CallExpression[176,182]
        callee: Identifier[176,180] name="read"
  body[4]: ExpressionStatement[185,325]
    expression: CallExpression[185,324]
      callee: FunctionExpression[186,320]
        params: Identifier[196,201] name="value"
        body: BlockStatement[203,320]
          body[0]: VariableDeclaration[206,247] kind="var"
            declarations: VariableDeclarator[210,246]
              id: Identifier[210,214] name="read"
              init: FunctionExpression[217,246]
                body: BlockStatement[229,246]
                  body: ReturnStatement[231,244]
                    argument: Identifier[238,243] name="value"
          body[1]: ExpressionStatement[249,267]
            expression: CallExpression[249,266]
              callee: Identifier[249,253] name="eval"
              arguments: Literal[254,265] value="value = 4" raw="\"value = 4\""
          body[2]: ExpressionStatement[269,318]
            expression: CallExpression[269,317]
              callee: MemberExpression[269,280]
                object: Identifier[269,276] name="console"
                property: Identifier[277,280] name="log"
              arguments[0]: Literal[281,287] value="eval" raw="\"eval\""
              arguments[1]: Identifier[289,294] name="value"
              arguments[2]: CallExpression[296,302]
                callee: Identifier[296,300] name="read"
              arguments[3]: MemberExpression[304,316] computed
                object: Identifier[304,313] name="arguments"
                property: Literal[314,315] value=0 raw="0"
      arguments: Literal[322,323] value=2 raw="2"
  body[5]: ExpressionStatement[326,422]
    expression: CallExpression[326,421]
      callee: FunctionExpression[327,418]
        body: BlockStatement[339,418]
          body[0]: VariableDeclaration[342,356] kind="var"
            declarations: VariableDeclarator[346,355]
              id: Identifier[346,351] name="value"
              init: Literal[354,355] value=7 raw="7"
          body[1]: ExpressionStatement[358,380]
            expression: CallExpression[358,379]
              callee: Identifier[358,362] name="eval"
              arguments: Literal[363,378] value="var value = 8" raw="\"var value = 8\""
          body[2]: ExpressionStatement[382,416]
            expression: CallExpression[382,415]
              callee: MemberExpression[382,393]
                object: Identifier[382,389] name="console"
                property: Identifier[390,393] name="log"
              arguments[0]: Literal[394,407] value="declaration" raw="\"declaration\""
              arguments[1]: Identifier[409,414] name="value"
```

## prints {"mode":"beautify"}: code

```
var value = 1;
var read;
try {
  throw 2;
} catch (value) {
  var value = 3;
  read =
    function() {
      return value;
    };
  console.log("caught", value);
}
console.log("outside", value, read());
(
  function(value) {
    var read =
      function() {
        return value;
      };
    eval("value = 4");
    console.log("eval", value, read(), arguments[0]);
  }
)(2);
(
  function() {
    var value = 7;
    eval("var value = 8");
    console.log("declaration", value);
  }
)();
```

## prints {"mode":"minify"}: code

```
var value=1;var read;try{throw 2}catch(value){var value=3;read=function(){return value};console.log("caught",value)}console.log("outside",value,read());(function(value){var read=function(){return value};eval("value = 4");console.log("eval",value,read(),arguments[0])})(2);(function(){var value=7;eval("var value = 8");console.log("declaration",value)})();
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
var value=1;var read;try{throw 2}catch(value){var value=3;read=function(){return value};console.log("caught",value)}console.log("outside",value,read());(function(value){var read=function(){return value};eval("value = 4");console.log("eval",value,read(),arguments[0])})(2);(function(){var value=7;eval("var value = 8");console.log("declaration",value)})();
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
var value=1,read;try{throw 2}catch(value){var value=3;read=function(){return value},console.log("caught",value)}console.log("outside",value,read()),function(value){var read=function(){return value};eval("value = 4"),console.log("eval",value,read(),arguments[0])}(2),function(){var value=7;eval("var value = 8"),console.log("declaration",value)}();
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
var value=1,read;try{throw 2}catch(value){var value=3;read=function(){return value},console.log("caught",value)}console.log("outside",value,read()),function(value){var read=function(){return value};eval("value = 4"),console.log("eval",value,read(),arguments[0])}(2),function(){var value=7;eval("var value = 8"),console.log("declaration",value)}();
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
var value=1,read;try{throw 2}catch(value){var value=3;read=function(){return value},console.log("caught",value)}console.log("outside",value,read()),function(value){var read=function(){return value};eval("value = 4"),console.log("eval",value,read(),arguments[0])}(2),function(){var value=7;eval("var value = 8"),console.log("declaration",value)}();
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
var value=1,read
try{throw 2}catch(value){var value=3
read=function(){return value}
console.log("caught",value)}console.log("outside",value,read());(function(value){var read=function(){return value}
eval("value = 4")
console.log("eval",value,read(),arguments[0])})(2);(function(){var value=7
eval("var value = 8")
console.log("declaration",value)})()

```

## prints {"mode":"copy"}: code

```
var value = 1;
var read;
try { throw 2; } catch (value) {
	var value = 3;
	read = function () { return value; };
	console.log("caught", value);
}
console.log("outside", value, read());
(function (value) {
	var read = function () { return value; };
	eval("value = 4");
	console.log("eval", value, read(), arguments[0]);
})(2);
(function () {
	var value = 7;
	eval("var value = 8");
	console.log("declaration", value);
})();

```
