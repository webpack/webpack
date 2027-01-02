## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[16,24] name[25,30] ([30,31] )[31,32] {[33,34] }[34,35] function[37,45] name[46,50] ([50,51] )[51,52] {[53,54] return[57,63] string[64,70|65,69]="text" ;[70,71] }[73,74] function[76,84] name[85,89] ([89,90] )[90,91] {[92,93] return[96,102] num[103,104] ;[104,105] }[107,108] comment[110,123|112,121|110,112]/* name[124,129] ([129,130] num[130,131] )[131,132] ;[132,133] name[135,140] ([140,141] num[141,142] )[142,143] ;[143,144] name[146,150] ([150,151] )[151,152] ;[152,153] comment[155,168|157,166|155,157]/* name[169,173] ([173,174] )[174,175] ;[175,176] name[178,182] ([182,183] )[183,184] ;[184,185] var[187,190] name[191,195] =[196,197] [[198,199] num[199,200] ,[200,201] num[202,203] ][203,204] ;[204,205] if[207,209] ([210,211] name[211,215] .[215,216] name[216,219] ([219,220] )[220,221] )[221,222] name[223,228] ([228,229] )[229,230] ;[230,231] else[233,237] name[238,242] ([242,243] )[243,244] ;[244,245] for[247,250] ([251,252] name[252,257] ([257,258] )[258,259] ;[259,260] name[261,265] .[265,266] name[266,269] ([269,270] )[270,271] ;[271,272] name[273,278] ([278,279] )[279,280] )[280,281] name[282,289] .[289,290] name[290,293] ([293,294] name[294,298] .[298,299] name[299,305] )[305,306] ;[306,307] try[309,312] {[313,314] comment[317,330|319,328|317,319]/* name[331,336] ([336,337] num[337,338] )[338,339] ;[339,340] }[342,343] catch[344,349] ([350,351] name[351,356] )[356,357] {[358,359] name[362,369] .[369,370] name[370,373] ([373,374] name[374,379] .[379,380] name[380,384] )[384,385] ;[385,386] }[388,389] ([391,392] function[392,400] ([401,402] )[402,403] {[404,405] name[408,412] ([412,413] )[413,414] ;[414,415] name[418,425] .[425,426] name[426,429] ([429,430] this[430,434] ==/!=/===/!==[435,438] name[439,448] )[448,449] ;[449,450] }[452,453] )[453,454] ([454,455] )[455,456] ;[456,457] ([459,460] function[460,468] ([469,470] )[470,471] {[472,473] ([476,477] function[477,485] ([486,487] )[487,488] {[489,490] return[494,500] string[501,513|502,512]="use strict" ;[513,514] }[517,518] )[518,519] ([519,520] )[520,521] ;[521,522] name[525,532] .[532,533] name[533,536] ([536,537] this[537,541] ==/!=/===/!==[542,545] name[546,555] )[555,556] ;[556,557] }[559,560] )[560,561] ([561,562] )[562,563] ;[563,564] name[566,573] .[573,574] name[574,577] ([577,578] string[578,584|579,583]="last" )[584,585] ;[585,586] }[587,588] )[588,589] ([589,590] )[590,591] ;[591,592] end=593
```

## parses: tree

```
Program[0,593] sourceType="module"
  body: ExpressionStatement[0,592]
    expression: CallExpression[0,591]
      callee: FunctionExpression[1,588]
        body: BlockStatement[13,588]
          body[0]: FunctionDeclaration[16,35]
            id: Identifier[25,30] name="empty"
            body: BlockStatement[33,35]
          body[1]: FunctionDeclaration[37,74]
            id: Identifier[46,50] name="text"
            body: BlockStatement[53,74]
              body: ReturnStatement[57,71]
                argument: Literal[64,70] value="text" raw="\"text\""
          body[2]: FunctionDeclaration[76,108]
            id: Identifier[85,89] name="five"
            body: BlockStatement[92,108]
              body: ReturnStatement[96,105]
                argument: Literal[103,104] value=5 raw="5"
          body[3]: ExpressionStatement[124,133]
            expression: CallExpression[124,132]
              callee: Identifier[124,129] name="empty"
              arguments: Literal[130,131] value=0 raw="0"
          body[4]: ExpressionStatement[135,144]
            expression: CallExpression[135,143]
              callee: Identifier[135,140] name="empty"
              arguments: Literal[141,142] value=1 raw="1"
          body[5]: ExpressionStatement[146,153]
            expression: CallExpression[146,152]
              callee: Identifier[146,150] name="text"
          body[6]: ExpressionStatement[169,176]
            expression: CallExpression[169,175]
              callee: Identifier[169,173] name="text"
          body[7]: ExpressionStatement[178,185]
            expression: CallExpression[178,184]
              callee: Identifier[178,182] name="five"
          body[8]: VariableDeclaration[187,205] kind="var"
            declarations: VariableDeclarator[191,204]
              id: Identifier[191,195] name="left"
              init: ArrayExpression[198,204]
                elements[0]: Literal[199,200] value=1 raw="1"
                elements[1]: Literal[202,203] value=2 raw="2"
          body[9]: IfStatement[207,245]
            test: CallExpression[211,221]
              callee: MemberExpression[211,219]
                object: Identifier[211,215] name="left"
                property: Identifier[216,219] name="pop"
            consequent: ExpressionStatement[223,231]
              expression: CallExpression[223,230]
                callee: Identifier[223,228] name="empty"
            alternate: ExpressionStatement[238,245]
              expression: CallExpression[238,244]
                callee: Identifier[238,242] name="text"
          body[10]: ForStatement[247,307]
            init: CallExpression[252,259]
              callee: Identifier[252,257] name="empty"
            test: CallExpression[261,271]
              callee: MemberExpression[261,269]
                object: Identifier[261,265] name="left"
                property: Identifier[266,269] name="pop"
            update: CallExpression[273,280]
              callee: Identifier[273,278] name="empty"
            body: ExpressionStatement[282,307]
              expression: CallExpression[282,306]
                callee: MemberExpression[282,293]
                  object: Identifier[282,289] name="console"
                  property: Identifier[290,293] name="log"
                arguments: MemberExpression[294,305]
                  object: Identifier[294,298] name="left"
                  property: Identifier[299,305] name="length"
          body[11]: TryStatement[309,389]
            block: BlockStatement[313,343]
              body: ExpressionStatement[331,340]
                expression: CallExpression[331,339]
                  callee: Identifier[331,336] name="empty"
                  arguments: Literal[337,338] value=0 raw="0"
            handler: CatchClause[344,389]
              param: Identifier[351,356] name="error"
              body: BlockStatement[358,389]
                body: ExpressionStatement[362,386]
                  expression: CallExpression[362,385]
                    callee: MemberExpression[362,373]
                      object: Identifier[362,369] name="console"
                      property: Identifier[370,373] name="log"
                    arguments: MemberExpression[374,384]
                      object: Identifier[374,379] name="error"
                      property: Identifier[380,384] name="name"
          body[12]: ExpressionStatement[391,457]
            expression: CallExpression[391,456]
              callee: FunctionExpression[392,453]
                body: BlockStatement[404,453]
                  body[0]: ExpressionStatement[408,415]
                    expression: CallExpression[408,414]
                      callee: Identifier[408,412] name="text"
                  body[1]: ExpressionStatement[418,450]
                    expression: CallExpression[418,449]
                      callee: MemberExpression[418,429]
                        object: Identifier[418,425] name="console"
                        property: Identifier[426,429] name="log"
                      arguments: BinaryExpression[430,448] operator="==="
                        left: ThisExpression[430,434]
                        right: Identifier[439,448] name="undefined"
          body[13]: ExpressionStatement[459,564]
            expression: CallExpression[459,563]
              callee: FunctionExpression[460,560]
                body: BlockStatement[472,560]
                  body[0]: ExpressionStatement[476,522]
                    expression: CallExpression[476,521]
                      callee: FunctionExpression[477,518]
                        body: BlockStatement[489,518]
                          body: ReturnStatement[494,514]
                            argument: Literal[501,513] value="use strict" raw="\"use strict\""
                  body[1]: ExpressionStatement[525,557]
                    expression: CallExpression[525,556]
                      callee: MemberExpression[525,536]
                        object: Identifier[525,532] name="console"
                        property: Identifier[533,536] name="log"
                      arguments: BinaryExpression[537,555] operator="==="
                        left: ThisExpression[537,541]
                        right: Identifier[546,555] name="undefined"
          body[14]: ExpressionStatement[566,586]
            expression: CallExpression[566,585]
              callee: MemberExpression[566,577]
                object: Identifier[566,573] name="console"
                property: Identifier[574,577] name="log"
              arguments: Literal[578,584] value="last" raw="\"last\""
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    function empty() {}
    function text() {
      return "text";
    }
    function five() {
      return 5;
    }
    empty(0);
    empty(1);
    text();
    text();
    five();
    var left = [1, 2];
    if (left.pop()) empty(); else text();
    for (empty(); left.pop(); empty()) console.log(left.length);
    try {
      empty(0);
    } catch (error) {
      console.log(error.name);
    }
    (
      function () {
        text();
        console.log(this === undefined);
      }
    )();
    (
      function () {
        (
          function () {
            return "use strict";
          }
        )();
        console.log(this === undefined);
      }
    )();
    console.log("last");
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function empty(){}function text(){return"text"}function five(){return 5}empty(0);empty(1);text();text();five();var left=[1,2];if(left.pop())empty();else text();for(empty();left.pop();empty())console.log(left.length);try{empty(0)}catch(error){console.log(error.name)}(function(){text();console.log(this===undefined)})();(function(){(function(){return"use strict"})();console.log(this===undefined)})();console.log("last")})();
```

## prints {"mode":"minify","sourceType":"script","compress":{"side_effects":false},"mangle":false}: code

```
!function(){0,0;"text";"text";5;var left=[1,2];for(left.pop()||"text",0;left.pop();0)console.log(left.length);try{0}catch(error){console.log(error.name)}!function(){;"text";console.log(this===void 0)}(),function(){;"use strict";console.log(this===void 0)}(),console.log("last")}();
```

## prints {"mode":"minify","sourceType":"script","ecma":2020,"compress":{"side_effects":false,"sequences":false},"mangle":true}: code

```
!function(){0;0;"text";"text";5;var n=[1,2];n.pop()||`text`;for(0;n.pop();0)console.log(n.length);try{0}catch(n){console.log(n.name)}!function(){;"text";console.log(this===void 0)}();!function(){;"use strict";console.log(this===void 0)}();console.log(`last`)}();
```

## prints {"mode":"copy"}: code

```
(function () {
	function empty() {}
	function text() {
		return "text";
	}
	function five() {
		return 5;
	}
	/*#__PURE__*/ empty(0);
	empty(1);
	text();
	/*#__PURE__*/ text();
	five();
	var left = [1, 2];
	if (left.pop()) empty();
	else text();
	for (empty(); left.pop(); empty()) console.log(left.length);
	try {
		/*#__PURE__*/ empty(0);
	} catch (error) {
		console.log(error.name);
	}
	(function () {
		text();
		console.log(this === undefined);
	})();
	(function () {
		(function () {
			return "use strict";
		})();
		console.log(this === undefined);
	})();
	console.log("last");
})();

```
