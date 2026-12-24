## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] var[14,17] name[18,24] =[25,26] ([27,28] function[28,36] ([37,38] name[38,43] )[43,44] {[45,46] if[48,50] ([51,52] num[52,53] )[53,54] return[55,61] name[62,66] ([66,67] name[67,72] )[72,73] ;[73,74] name[76,81] =[82,83] num[84,85] ;[85,86] function[88,96] name[97,101] ([101,102] name[102,107] )[107,108] {[109,110] name[113,116] .[116,117] name[117,121] ([121,122] name[122,127] )[127,128] ;[128,129] return[132,138] name[139,144] ;[144,145] }[147,148] }[149,150] )[150,151] ([151,152] num[152,153] )[153,154] ;[154,155] var[156,159] name[160,164] =[165,166] ([167,168] function[168,176] ([177,178] name[178,183] )[183,184] {[185,186] var[188,191] name[192,196] ;[196,197] if[199,201] ([202,203] num[203,204] )[204,205] return[206,212] name[213,216] .[216,217] name[217,221] ([221,222] string[222,228|223,227]="kept" )[228,229] ,[229,230] name[231,235] ([235,236] num[236,237] ,[237,238] name[239,244] )[244,245] ;[245,246] name[248,253] =[254,255] num[256,257] ;[257,258] function[260,268] name[269,273] ([273,274] name[274,279] ,[279,280] name[281,286] )[286,287] {[288,289] name[292,296] =[297,298] name[299,304] ;[304,305] return[308,314] name[315,320] ;[320,321] }[323,324] }[325,326] )[326,327] ([327,328] string[328,335|329,334]="value" )[335,336] ;[336,337] name[338,345] .[345,346] name[346,349] ([349,350] name[350,356] ,[356,357] name[358,362] ,[362,363] name[364,367] .[367,368] name[368,372] ([372,373] )[373,374] )[374,375] ;[375,376] end=377
```

## parses: tree

```
Program[0,377] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: VariableDeclaration[14,155] kind="var"
    declarations: VariableDeclarator[18,154]
      id: Identifier[18,24] name="folded"
      init: CallExpression[27,154]
        callee: FunctionExpression[28,150]
          params: Identifier[38,43] name="value"
          body: BlockStatement[45,150]
            body[0]: IfStatement[48,74]
              test: Literal[52,53] value=1 raw="1"
              consequent: ReturnStatement[55,74]
                argument: CallExpression[62,73]
                  callee: Identifier[62,66] name="pass"
                  arguments: Identifier[67,72] name="value"
            body[1]: ExpressionStatement[76,86]
              expression: AssignmentExpression[76,85] operator="="
                left: Identifier[76,81] name="value"
                right: Literal[84,85] value=1 raw="1"
            body[2]: FunctionDeclaration[88,148]
              id: Identifier[97,101] name="pass"
              params: Identifier[102,107] name="taken"
              body: BlockStatement[109,148]
                body[0]: ExpressionStatement[113,129]
                  expression: CallExpression[113,128]
                    callee: MemberExpression[113,121]
                      object: Identifier[113,116] name="log"
                      property: Identifier[117,121] name="push"
                    arguments: Identifier[122,127] name="taken"
                body[1]: ReturnStatement[132,145]
                  argument: Identifier[139,144] name="taken"
        arguments: Literal[152,153] value=1 raw="1"
  body[2]: VariableDeclaration[156,337] kind="var"
    declarations: VariableDeclarator[160,336]
      id: Identifier[160,164] name="kept"
      init: CallExpression[167,336]
        callee: FunctionExpression[168,326]
          params: Identifier[178,183] name="value"
          body: BlockStatement[185,326]
            body[0]: VariableDeclaration[188,197] kind="var"
              declarations: VariableDeclarator[192,196]
                id: Identifier[192,196] name="held"
            body[1]: IfStatement[199,246]
              test: Literal[203,204] value=1 raw="1"
              consequent: ReturnStatement[206,246]
                argument: SequenceExpression[213,245]
                  expressions[0]: CallExpression[213,229]
                    callee: MemberExpression[213,221]
                      object: Identifier[213,216] name="log"
                      property: Identifier[217,221] name="push"
                    arguments: Literal[222,228] value="kept" raw="\"kept\""
                  expressions[1]: CallExpression[231,245]
                    callee: Identifier[231,235] name="pass"
                    arguments[0]: Literal[236,237] value=2 raw="2"
                    arguments[1]: Identifier[239,244] name="value"
            body[2]: ExpressionStatement[248,258]
              expression: AssignmentExpression[248,257] operator="="
                left: Identifier[248,253] name="value"
                right: Literal[256,257] value=3 raw="3"
            body[3]: FunctionDeclaration[260,324]
              id: Identifier[269,273] name="pass"
              params[0]: Identifier[274,279] name="first"
              params[1]: Identifier[281,286] name="taken"
              body: BlockStatement[288,324]
                body[0]: ExpressionStatement[292,305]
                  expression: AssignmentExpression[292,304] operator="="
                    left: Identifier[292,296] name="held"
                    right: Identifier[299,304] name="first"
                body[1]: ReturnStatement[308,321]
                  argument: Identifier[315,320] name="taken"
        arguments: Literal[328,335] value="value" raw="\"value\""
  body[3]: ExpressionStatement[338,376]
    expression: CallExpression[338,375]
      callee: MemberExpression[338,349]
        object: Identifier[338,345] name="console"
        property: Identifier[346,349] name="log"
      arguments[0]: Identifier[350,356] name="folded"
      arguments[1]: Identifier[358,362] name="kept"
      arguments[2]: CallExpression[364,374]
        callee: MemberExpression[364,372]
          object: Identifier[364,367] name="log"
          property: Identifier[368,372] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
var folded =
  function (value) {
    if (1) return pass(value);
    value = 1;
    function pass(taken) {
      log.push(taken);
      return taken;
    }
  }(1);
var kept =
  function (value) {
    var held;
    if (1) return log.push("kept"), pass(2, value);
    value = 3;
    function pass(first, taken) {
      held = first;
      return taken;
    }
  }("value");
console.log(folded, kept, log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];var folded=function(value){if(1)return pass(value);value=1;function pass(taken){log.push(taken);return taken}}(1);var kept=function(value){var held;if(1)return log.push("kept"),pass(2,value);value=3;function pass(first,taken){held=first;return taken}}("value");console.log(folded,kept,log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[],folded=(log.push(1),1),kept=function(e){return log.push("kept"),e}("value");console.log(folded,kept,log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[],folded=(log.push(1),1),kept=function(value){return log.push("kept"),value}("value");console.log(folded,kept,log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
var folded = (function (value) {
	if (1) return pass(value);
	value = 1;
	function pass(taken) {
		log.push(taken);
		return taken;
	}
})(1);
var kept = (function (value) {
	var held;
	if (1) return log.push("kept"), pass(2, value);
	value = 3;
	function pass(first, taken) {
		held = first;
		return taken;
	}
})("value");
console.log(folded, kept, log.join());

```
