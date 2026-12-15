## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[16,24] name[25,27] ([27,28] name[28,29] )[29,30] {[31,32] return[35,41] name[42,43] ;[43,44] }[46,47] name[49,56] .[56,57] name[57,60] ([60,61] name[61,63] ([63,64] num[64,65] )[65,66] ,[66,67] name[68,70] ([70,71] string[71,76|72,75]="two" )[76,77] )[77,78] ;[78,79] }[80,81] )[81,82] ([82,83] )[83,84] ;[84,85] ([86,87] function[87,95] ([96,97] )[97,98] {[99,100] function[102,110] name[111,116] ([116,117] name[117,118] ,[118,119] name[120,121] =[122,123] num[124,126] )[126,127] {[128,129] return[132,138] name[139,140] ;[140,141] }[143,144] name[146,153] .[153,154] name[154,157] ([157,158] name[158,163] ([163,164] num[164,165] )[165,166] +/-[167,168] name[169,174] ([174,175] num[175,176] )[176,177] )[177,178] ;[178,179] }[180,181] )[181,182] ([182,183] )[183,184] ;[184,185] ([186,187] function[187,195] ([196,197] )[197,198] {[199,200] function[202,210] name[211,215] ([215,216] name[216,217] )[217,218] {[219,220] return[223,229] name[230,231] ;[231,232] }[234,235] var[237,240] name[241,242] =[243,244] {[245,246] }[246,247] ;[247,248] name[250,257] .[257,258] name[258,261] ([261,262] name[262,266] ([266,267] name[267,268] )[268,269] ==/!=/===/!==[270,273] name[274,275] ,[275,276] name[277,281] ([281,282] )[282,283] )[283,284] ;[284,285] }[286,287] )[287,288] ([288,289] )[289,290] ;[290,291] ([292,293] function[293,301] ([302,303] )[303,304] {[305,306] function[308,316] name[317,323] ([323,324] name[324,325] )[325,326] {[327,328] name[331,332] =[333,334] num[335,336] ;[336,337] return[340,346] name[347,348] ;[348,349] }[351,352] name[354,361] .[361,362] name[362,365] ([365,366] name[366,372] ([372,373] num[373,374] )[374,375] )[375,376] ;[376,377] }[378,379] )[379,380] ([380,381] )[381,382] ;[382,383] ([384,385] function[385,393] ([394,395] )[395,396] {[397,398] function[400,408] name[409,415] ([415,416] name[416,417] ,[417,418] name[419,420] )[420,421] {[422,423] return[426,432] name[433,434] ;[434,435] }[437,438] name[440,447] .[447,448] name[448,451] ([451,452] name[452,458] ([458,459] num[459,460] )[460,461] )[461,462] ;[462,463] }[464,465] )[465,466] ([466,467] )[467,468] ;[468,469] end=470
```

## parses: tree

```
Program[0,470] sourceType="module"
  body[0]: ExpressionStatement[0,85]
    expression: CallExpression[0,84]
      callee: FunctionExpression[1,81]
        body: BlockStatement[13,81]
          body[0]: FunctionDeclaration[16,47]
            id: Identifier[25,27] name="id"
            params: Identifier[28,29] name="x"
            body: BlockStatement[31,47]
              body: ReturnStatement[35,44]
                argument: Identifier[42,43] name="x"
          body[1]: ExpressionStatement[49,79]
            expression: CallExpression[49,78]
              callee: MemberExpression[49,60]
                object: Identifier[49,56] name="console"
                property: Identifier[57,60] name="log"
              arguments[0]: CallExpression[61,66]
                callee: Identifier[61,63] name="id"
                arguments: Literal[64,65] value=1 raw="1"
              arguments[1]: CallExpression[68,77]
                callee: Identifier[68,70] name="id"
                arguments: Literal[71,76] value="two" raw="\"two\""
  body[1]: ExpressionStatement[86,185]
    expression: CallExpression[86,184]
      callee: FunctionExpression[87,181]
        body: BlockStatement[99,181]
          body[0]: FunctionDeclaration[102,144]
            id: Identifier[111,116] name="first"
            params[0]: Identifier[117,118] name="x"
            params[1]: AssignmentPattern[120,126]
              left: Identifier[120,121] name="y"
              right: Literal[124,126] value=42 raw="42"
            body: BlockStatement[128,144]
              body: ReturnStatement[132,141]
                argument: Identifier[139,140] name="x"
          body[1]: ExpressionStatement[146,179]
            expression: CallExpression[146,178]
              callee: MemberExpression[146,157]
                object: Identifier[146,153] name="console"
                property: Identifier[154,157] name="log"
              arguments: BinaryExpression[158,177] operator="+"
                left: CallExpression[158,166]
                  callee: Identifier[158,163] name="first"
                  arguments: Literal[164,165] value=1 raw="1"
                right: CallExpression[169,177]
                  callee: Identifier[169,174] name="first"
                  arguments: Literal[175,176] value=2 raw="2"
  body[2]: ExpressionStatement[186,291]
    expression: CallExpression[186,290]
      callee: FunctionExpression[187,287]
        body: BlockStatement[199,287]
          body[0]: FunctionDeclaration[202,235]
            id: Identifier[211,215] name="same"
            params: Identifier[216,217] name="x"
            body: BlockStatement[219,235]
              body: ReturnStatement[223,232]
                argument: Identifier[230,231] name="x"
          body[1]: VariableDeclaration[237,248] kind="var"
            declarations: VariableDeclarator[241,247]
              id: Identifier[241,242] name="o"
              init: ObjectExpression[245,247]
          body[2]: ExpressionStatement[250,285]
            expression: CallExpression[250,284]
              callee: MemberExpression[250,261]
                object: Identifier[250,257] name="console"
                property: Identifier[258,261] name="log"
              arguments[0]: BinaryExpression[262,275] operator="==="
                left: CallExpression[262,269]
                  callee: Identifier[262,266] name="same"
                  arguments: Identifier[267,268] name="o"
                right: Identifier[274,275] name="o"
              arguments[1]: CallExpression[277,283]
                callee: Identifier[277,281] name="same"
  body[3]: ExpressionStatement[292,383]
    expression: CallExpression[292,382]
      callee: FunctionExpression[293,379]
        body: BlockStatement[305,379]
          body[0]: FunctionDeclaration[308,352]
            id: Identifier[317,323] name="writes"
            params: Identifier[324,325] name="x"
            body: BlockStatement[327,352]
              body[0]: ExpressionStatement[331,337]
                expression: AssignmentExpression[331,336] operator="="
                  left: Identifier[331,332] name="x"
                  right: Literal[335,336] value=3 raw="3"
              body[1]: ReturnStatement[340,349]
                argument: Identifier[347,348] name="x"
          body[1]: ExpressionStatement[354,377]
            expression: CallExpression[354,376]
              callee: MemberExpression[354,365]
                object: Identifier[354,361] name="console"
                property: Identifier[362,365] name="log"
              arguments: CallExpression[366,375]
                callee: Identifier[366,372] name="writes"
                arguments: Literal[373,374] value=1 raw="1"
  body[4]: ExpressionStatement[384,469]
    expression: CallExpression[384,468]
      callee: FunctionExpression[385,465]
        body: BlockStatement[397,465]
          body[0]: FunctionDeclaration[400,438]
            id: Identifier[409,415] name="second"
            params[0]: Identifier[416,417] name="x"
            params[1]: Identifier[419,420] name="y"
            body: BlockStatement[422,438]
              body: ReturnStatement[426,435]
                argument: Identifier[433,434] name="y"
          body[1]: ExpressionStatement[440,463]
            expression: CallExpression[440,462]
              callee: MemberExpression[440,451]
                object: Identifier[440,447] name="console"
                property: Identifier[448,451] name="log"
              arguments: CallExpression[452,461]
                callee: Identifier[452,458] name="second"
                arguments: Literal[459,460] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(
  function() {
    function id(x) {
      return x;
    }
    console.log(id(1), id("two"));
  }
)();
(
  function() {
    function first(x, y = 42) {
      return x;
    }
    console.log(first(1) + first(2));
  }
)();
(
  function() {
    function same(x) {
      return x;
    }
    var o = {};
    console.log(same(o) === o, same());
  }
)();
(
  function() {
    function writes(x) {
      x = 3;
      return x;
    }
    console.log(writes(1));
  }
)();
(
  function() {
    function second(x, y) {
      return y;
    }
    console.log(second(1));
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function id(x){return x}console.log(id(1),id("two"))})();(function(){function first(x,y=42){return x}console.log(first(1)+first(2))})();(function(){function same(x){return x}var o={};console.log(same(o)===o,same())})();(function(){function writes(x){x=3;return x}console.log(writes(1))})();(function(){function second(x,y){return y}console.log(second(1))})();
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
console.log(1,"two"),console.log(3),function(){function n(n){return n}var o={};console.log(n(o)===o,void 0)}(),console.log(3),console.log(void 0);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(1,"two"),console.log(3),function(){function same(x){return x}var o={};console.log(same(o)===o,void 0)}(),console.log(3),console.log(void 0);
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
(function(){function id(x){return x}console.log(id(1),id("two"))})();(function(){function first(x){return x}console.log(first(1)+first(2))})();(function(){function same(x){return x}var o={};console.log(same(o)===o,same())})();(function(){function writes(x){return 3}console.log(writes())})();(function(){function second(x,y){return y}console.log(second())})();
```

## prints {"mode":"copy"}: code

```
(function () {
	function id(x) {
		return x;
	}
	console.log(id(1), id("two"));
})();
(function () {
	function first(x, y = 42) {
		return x;
	}
	console.log(first(1) + first(2));
})();
(function () {
	function same(x) {
		return x;
	}
	var o = {};
	console.log(same(o) === o, same());
})();
(function () {
	function writes(x) {
		x = 3;
		return x;
	}
	console.log(writes(1));
})();
(function () {
	function second(x, y) {
		return y;
	}
	console.log(second(1));
})();

```
