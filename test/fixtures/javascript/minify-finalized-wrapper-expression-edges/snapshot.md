## tokenizes: tokens

```
name[0,7] .[7,8] name[8,19] =[20,21] function[22,30] ([31,32] name[32,40] )[40,41] {[42,43] name[45,52] .[52,53] name[53,56] ([56,57] string[57,66|58,65]="capture" ,[66,67] name[68,76] ([76,77] )[77,78] )[78,79] ;[79,80] }[81,82] ;[82,83] name[84,91] .[91,92] name[92,109] =[110,111] function[112,120] ([121,122] name[122,126] )[126,127] {[128,129] name[131,138] .[138,139] name[139,142] ([142,143] string[143,151|144,150]="before" )[151,152] ;[152,153] try[155,158] {[159,160] name[163,170] .[170,171] name[171,174] ([174,175] string[175,180|176,179]="try" )[180,181] ;[181,182] }[184,185] finally[186,193] {[194,195] }[197,198] name[200,207] .[207,208] name[208,211] ([211,212] string[212,223|213,222]="after-try" )[223,224] ;[224,225] name[227,232] :[232,233] if[234,236] ([237,238] name[238,242] )[242,243] name[244,251] .[251,252] name[252,255] ([255,256] string[256,262|257,261]="then" )[262,263] ;[263,264] else[266,270] name[271,278] .[278,279] name[279,282] ([282,283] string[283,289|284,288]="else" )[289,290] ;[290,291] name[293,300] .[300,301] name[301,304] ([304,305] string[305,318|306,317]="after-label" )[318,319] ;[319,320] do[322,324] name[325,332] .[332,333] name[333,336] ([336,337] string[337,341|338,340]="do" )[341,342] ;[342,343] while[345,350] ([351,352] false[352,357] )[357,358] ;[358,359] name[361,368] .[368,369] name[369,372] ([372,373] string[373,383|374,382]="after-do" )[383,384] ;[384,385] ([387,388] function[388,396] ([397,398] )[398,399] {[400,401] var[404,407] name[408,413] =[414,415] num[416,417] ;[417,418] name[421,428] .[428,429] name[429,440] ([440,441] function[441,449] ([450,451] )[451,452] {[453,454] return[458,464] name[465,470] ++/--[470,472] ;[472,473] }[476,477] )[477,478] ;[478,479] return[482,488] name[489,496] .[496,497] name[497,500] ([500,501] string[501,509|502,508]="return" )[509,510] ;[510,511] }[513,514] )[514,515] ([515,516] )[516,517] ;[517,518] name[520,527] .[527,528] name[528,531] ([531,532] string[532,546|533,545]="after-return" )[546,547] ;[547,548] }[549,550] ;[550,551] name[552,559] .[559,560] name[560,577] ([577,578] true[578,582] )[582,583] ;[583,584] name[585,592] .[592,593] name[593,610] ([610,611] false[611,616] )[616,617] ;[617,618] delete[619,625] name[626,633] .[633,634] name[634,651] ;[651,652] delete[653,659] name[660,667] .[667,668] name[668,679] ;[679,680] end=681
```

## parses: tree

```
Program[0,681] sourceType="module"
  body[0]: ExpressionStatement[0,83]
    expression: AssignmentExpression[0,82] operator="="
      left: MemberExpression[0,19]
        object: Identifier[0,7] name="console"
        property: Identifier[8,19] name="captureEdge"
      right: FunctionExpression[22,82]
        params: Identifier[32,40] name="callback"
        body: BlockStatement[42,82]
          body: ExpressionStatement[45,80]
            expression: CallExpression[45,79]
              callee: MemberExpression[45,56]
                object: Identifier[45,52] name="console"
                property: Identifier[53,56] name="log"
              arguments[0]: Literal[57,66] value="capture" raw="\"capture\""
              arguments[1]: CallExpression[68,78]
                callee: Identifier[68,76] name="callback"
  body[1]: ExpressionStatement[84,551]
    expression: AssignmentExpression[84,550] operator="="
      left: MemberExpression[84,109]
        object: Identifier[84,91] name="console"
        property: Identifier[92,109] name="checkWrapperEdges"
      right: FunctionExpression[112,550]
        params: Identifier[122,126] name="flag"
        body: BlockStatement[128,550]
          body[0]: ExpressionStatement[131,153]
            expression: CallExpression[131,152]
              callee: MemberExpression[131,142]
                object: Identifier[131,138] name="console"
                property: Identifier[139,142] name="log"
              arguments: Literal[143,151] value="before" raw="\"before\""
          body[1]: TryStatement[155,198]
            block: BlockStatement[159,185]
              body: ExpressionStatement[163,182]
                expression: CallExpression[163,181]
                  callee: MemberExpression[163,174]
                    object: Identifier[163,170] name="console"
                    property: Identifier[171,174] name="log"
                  arguments: Literal[175,180] value="try" raw="\"try\""
            finalizer: BlockStatement[194,198]
          body[2]: ExpressionStatement[200,225]
            expression: CallExpression[200,224]
              callee: MemberExpression[200,211]
                object: Identifier[200,207] name="console"
                property: Identifier[208,211] name="log"
              arguments: Literal[212,223] value="after-try" raw="\"after-try\""
          body[3]: LabeledStatement[227,291]
            label: Identifier[227,232] name="label"
            body: IfStatement[234,291]
              test: Identifier[238,242] name="flag"
              consequent: ExpressionStatement[244,264]
                expression: CallExpression[244,263]
                  callee: MemberExpression[244,255]
                    object: Identifier[244,251] name="console"
                    property: Identifier[252,255] name="log"
                  arguments: Literal[256,262] value="then" raw="\"then\""
              alternate: ExpressionStatement[271,291]
                expression: CallExpression[271,290]
                  callee: MemberExpression[271,282]
                    object: Identifier[271,278] name="console"
                    property: Identifier[279,282] name="log"
                  arguments: Literal[283,289] value="else" raw="\"else\""
          body[4]: ExpressionStatement[293,320]
            expression: CallExpression[293,319]
              callee: MemberExpression[293,304]
                object: Identifier[293,300] name="console"
                property: Identifier[301,304] name="log"
              arguments: Literal[305,318] value="after-label" raw="\"after-label\""
          body[5]: DoWhileStatement[322,359]
            body: ExpressionStatement[325,343]
              expression: CallExpression[325,342]
                callee: MemberExpression[325,336]
                  object: Identifier[325,332] name="console"
                  property: Identifier[333,336] name="log"
                arguments: Literal[337,341] value="do" raw="\"do\""
            test: Literal[352,357] value=false raw="false"
          body[6]: ExpressionStatement[361,385]
            expression: CallExpression[361,384]
              callee: MemberExpression[361,372]
                object: Identifier[361,368] name="console"
                property: Identifier[369,372] name="log"
              arguments: Literal[373,383] value="after-do" raw="\"after-do\""
          body[7]: ExpressionStatement[387,518]
            expression: CallExpression[387,517]
              callee: FunctionExpression[388,514]
                body: BlockStatement[400,514]
                  body[0]: VariableDeclaration[404,418] kind="var"
                    declarations: VariableDeclarator[408,417]
                      id: Identifier[408,413] name="count"
                      init: Literal[416,417] value=1 raw="1"
                  body[1]: ExpressionStatement[421,479]
                    expression: CallExpression[421,478]
                      callee: MemberExpression[421,440]
                        object: Identifier[421,428] name="console"
                        property: Identifier[429,440] name="captureEdge"
                      arguments: FunctionExpression[441,477]
                        body: BlockStatement[453,477]
                          body: ReturnStatement[458,473]
                            argument: UpdateExpression[465,472] operator="++"
                              argument: Identifier[465,470] name="count"
                  body[2]: ReturnStatement[482,511]
                    argument: CallExpression[489,510]
                      callee: MemberExpression[489,500]
                        object: Identifier[489,496] name="console"
                        property: Identifier[497,500] name="log"
                      arguments: Literal[501,509] value="return" raw="\"return\""
          body[8]: ExpressionStatement[520,548]
            expression: CallExpression[520,547]
              callee: MemberExpression[520,531]
                object: Identifier[520,527] name="console"
                property: Identifier[528,531] name="log"
              arguments: Literal[532,546] value="after-return" raw="\"after-return\""
  body[2]: ExpressionStatement[552,584]
    expression: CallExpression[552,583]
      callee: MemberExpression[552,577]
        object: Identifier[552,559] name="console"
        property: Identifier[560,577] name="checkWrapperEdges"
      arguments: Literal[578,582] value=true raw="true"
  body[3]: ExpressionStatement[585,618]
    expression: CallExpression[585,617]
      callee: MemberExpression[585,610]
        object: Identifier[585,592] name="console"
        property: Identifier[593,610] name="checkWrapperEdges"
      arguments: Literal[611,616] value=false raw="false"
  body[4]: ExpressionStatement[619,652]
    expression: UnaryExpression[619,651] prefix operator="delete"
      argument: MemberExpression[626,651]
        object: Identifier[626,633] name="console"
        property: Identifier[634,651] name="checkWrapperEdges"
  body[5]: ExpressionStatement[653,680]
    expression: UnaryExpression[653,679] prefix operator="delete"
      argument: MemberExpression[660,679]
        object: Identifier[660,667] name="console"
        property: Identifier[668,679] name="captureEdge"
```

## prints {"mode":"beautify"}: code

```
console.captureEdge = function (callback) {
  console.log("capture", callback());
};
console.checkWrapperEdges = function (flag) {
  console.log("before");
  try {
    console.log("try");
  } finally {}
  console.log("after-try");
  label: if (flag) console.log("then"); else console.log("else");
  console.log("after-label");
  do {
    console.log("do");
  } while (false);
  console.log("after-do");
  (
    function () {
      var count = 1;
      console.captureEdge(function () {
        return count++;
      });
      return console.log("return");
    }
  )();
  console.log("after-return");
};
console.checkWrapperEdges(true);
console.checkWrapperEdges(false);
delete console.checkWrapperEdges;
delete console.captureEdge;
```

## prints {"mode":"minify"}: code

```
console.captureEdge=function(callback){console.log("capture",callback())};console.checkWrapperEdges=function(flag){console.log("before");try{console.log("try")}finally{}console.log("after-try");label:if(flag)console.log("then");else console.log("else");console.log("after-label");do{console.log("do")}while(false);console.log("after-do");(function(){var count=1;console.captureEdge(function(){return count++});return console.log("return")})();console.log("after-return")};console.checkWrapperEdges(true);console.checkWrapperEdges(false);delete console.checkWrapperEdges;delete console.captureEdge;
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"sourceType":"script","module":false}: code

```
console.captureEdge=function(callback){console.log("capture",callback())},console.checkWrapperEdges=function(flag){console.log("before"),console.log("try"),console.log("after-try"),console.log(flag?"then":"else"),console.log("after-label"),console.log("do"),console.log("after-do");var count=1;console.captureEdge(function(){return count++}),console.log("return"),console.log("after-return")},console.checkWrapperEdges(!0),console.checkWrapperEdges(!1),delete console.checkWrapperEdges,delete console.captureEdge;
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"sourceType":"module","module":true}: code

```
console.captureEdge=function(e){console.log("capture",e())},console.checkWrapperEdges=function(e){console.log("before"),console.log("try"),console.log("after-try"),console.log(e?"then":"else"),console.log("after-label"),console.log("do"),console.log("after-do");var o=1;console.captureEdge(function(){return o++}),console.log("return"),console.log("after-return")},console.checkWrapperEdges(!0),console.checkWrapperEdges(!1),delete console.checkWrapperEdges,delete console.captureEdge;
```

## prints {"mode":"copy"}: code

```
console.captureEdge = function (callback) {
	console.log("capture", callback());
};
console.checkWrapperEdges = function (flag) {
	console.log("before");
	try {
		console.log("try");
	} finally {
	}
	console.log("after-try");
	label: if (flag) console.log("then");
	else console.log("else");
	console.log("after-label");
	do console.log("do");
	while (false);
	console.log("after-do");
	(function () {
		var count = 1;
		console.captureEdge(function () {
			return count++;
		});
		return console.log("return");
	})();
	console.log("after-return");
};
console.checkWrapperEdges(true);
console.checkWrapperEdges(false);
delete console.checkWrapperEdges;
delete console.captureEdge;

```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"sourceType":"script","module":false}: code

```
console.captureEdge=function(e){console.log("capture",e())},console.checkWrapperEdges=function(e){console.log("before"),console.log("try"),console.log("after-try"),console.log(e?"then":"else"),console.log("after-label"),console.log("do"),console.log("after-do");var o=1;console.captureEdge(function(){return o++}),console.log("return"),console.log("after-return")},console.checkWrapperEdges(!0),console.checkWrapperEdges(!1),delete console.checkWrapperEdges,delete console.captureEdge;
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"sourceType":"module","module":true}: code

```
console.captureEdge=function(callback){console.log("capture",callback())},console.checkWrapperEdges=function(flag){console.log("before"),console.log("try"),console.log("after-try"),console.log(flag?"then":"else"),console.log("after-label"),console.log("do"),console.log("after-do");var count=1;console.captureEdge(function(){return count++}),console.log("return"),console.log("after-return")},console.checkWrapperEdges(!0),console.checkWrapperEdges(!1),delete console.checkWrapperEdges,delete console.captureEdge;
```
