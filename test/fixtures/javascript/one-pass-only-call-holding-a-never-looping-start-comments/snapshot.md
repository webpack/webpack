## tokenizes: tokens

```
comment[0,20|2,18|0,2]/* ([21,22] function[22,30] ([31,32] )[32,33] {[34,35] for[37,40] ([41,42] var[42,45] name[46,51] =[52,53] num[54,55] ;[55,56] num[57,58] ;[58,59] )[59,60] ;[60,61] name[63,70] .[70,71] name[71,74] ([74,75] name[75,80] )[80,81] ;[81,82] }[83,84] )[84,85] ([85,86] )[86,87] ;[87,88] ([89,90] function[90,98] ([99,100] )[100,101] {[102,103] for[105,108] ([109,110] var[110,113] name[114,119] =[120,121] comment[122,148|124,146|122,124]/* num[149,150] ;[150,151] num[152,153] ;[153,154] )[154,155] ;[155,156] name[158,165] .[165,166] name[166,169] ([169,170] name[170,175] )[175,176] ;[176,177] }[178,179] )[179,180] ([180,181] )[181,182] ;[182,183] ([184,185] function[185,193] ([194,195] name[195,198] )[198,199] {[200,201] comment[203,231|205,229|203,205]/* for[233,236] ([237,238] var[238,241] name[242,247] =[248,249] num[250,251] ;[251,252] num[253,254] ;[254,255] )[255,256] ;[256,257] name[259,266] .[266,267] name[267,270] ([270,271] name[271,276] ,[276,277] name[278,281] )[281,282] ;[282,283] }[284,285] )[285,286] ([286,287] num[287,288] )[288,289] ;[289,290] ([291,292] function[292,300] ([301,302] )[302,303] {[304,305] name[307,314] .[314,315] name[315,318] ([318,319] string[319,327|320,326]="before" )[327,328] ;[328,329] comment[331,361|333,359|331,333]/* for[363,366] ([367,368] var[368,371] name[372,377] =[378,379] num[380,381] ;[381,382] num[383,384] ;[384,385] )[385,386] ;[386,387] name[389,396] .[396,397] name[397,400] ([400,401] name[401,406] )[406,407] ;[407,408] }[409,410] )[410,411] ([411,412] )[412,413] ;[413,414] end=415
```

## parses: tree

```
Program[0,415] sourceType="module"
  body[0]: ExpressionStatement[21,88]
    expression: CallExpression[21,87]
      callee: FunctionExpression[22,84]
        body: BlockStatement[34,84]
          body[0]: ForStatement[37,61]
            init: VariableDeclaration[42,55] kind="var"
              declarations: VariableDeclarator[46,55]
                id: Identifier[46,51] name="value"
                init: Literal[54,55] value=5 raw="5"
            test: Literal[57,58] value=0 raw="0"
            body: EmptyStatement[60,61]
          body[1]: ExpressionStatement[63,82]
            expression: CallExpression[63,81]
              callee: MemberExpression[63,74]
                object: Identifier[63,70] name="console"
                property: Identifier[71,74] name="log"
              arguments: Identifier[75,80] name="value"
  body[1]: ExpressionStatement[89,183]
    expression: CallExpression[89,182]
      callee: FunctionExpression[90,179]
        body: BlockStatement[102,179]
          body[0]: ForStatement[105,156]
            init: VariableDeclaration[110,150] kind="var"
              declarations: VariableDeclarator[114,150]
                id: Identifier[114,119] name="value"
                init: Literal[149,150] value=5 raw="5"
            test: Literal[152,153] value=0 raw="0"
            body: EmptyStatement[155,156]
          body[1]: ExpressionStatement[158,177]
            expression: CallExpression[158,176]
              callee: MemberExpression[158,169]
                object: Identifier[158,165] name="console"
                property: Identifier[166,169] name="log"
              arguments: Identifier[170,175] name="value"
  body[2]: ExpressionStatement[184,290]
    expression: CallExpression[184,289]
      callee: FunctionExpression[185,285]
        params: Identifier[195,198] name="arg"
        body: BlockStatement[200,285]
          body[0]: ForStatement[233,257]
            init: VariableDeclaration[238,251] kind="var"
              declarations: VariableDeclarator[242,251]
                id: Identifier[242,247] name="value"
                init: Literal[250,251] value=5 raw="5"
            test: Literal[253,254] value=0 raw="0"
            body: EmptyStatement[256,257]
          body[1]: ExpressionStatement[259,283]
            expression: CallExpression[259,282]
              callee: MemberExpression[259,270]
                object: Identifier[259,266] name="console"
                property: Identifier[267,270] name="log"
              arguments[0]: Identifier[271,276] name="value"
              arguments[1]: Identifier[278,281] name="arg"
      arguments: Literal[287,288] value=1 raw="1"
  body[3]: ExpressionStatement[291,414]
    expression: CallExpression[291,413]
      callee: FunctionExpression[292,410]
        body: BlockStatement[304,410]
          body[0]: ExpressionStatement[307,329]
            expression: CallExpression[307,328]
              callee: MemberExpression[307,318]
                object: Identifier[307,314] name="console"
                property: Identifier[315,318] name="log"
              arguments: Literal[319,327] value="before" raw="\"before\""
          body[1]: ForStatement[363,387]
            init: VariableDeclaration[368,381] kind="var"
              declarations: VariableDeclarator[372,381]
                id: Identifier[372,377] name="value"
                init: Literal[380,381] value=5 raw="5"
            test: Literal[383,384] value=0 raw="0"
            body: EmptyStatement[386,387]
          body[2]: ExpressionStatement[389,408]
            expression: CallExpression[389,407]
              callee: MemberExpression[389,400]
                object: Identifier[389,396] name="console"
                property: Identifier[397,400] name="log"
              arguments: Identifier[401,406] name="value"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    for (var value = 5; 0;) ;
    console.log(value);
  }
)();
(
  function () {
    for (var value = 5; 0;) ;
    console.log(value);
  }
)();
(
  function (arg) {
    for (var value = 5; 0;) ;
    console.log(value, arg);
  }
)(1);
(
  function () {
    console.log("before");
    for (var value = 5; 0;) ;
    console.log(value);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){for(var value=5;0;);console.log(value)})();(function(){for(var value=5;0;);console.log(value)})();(function(arg){for(var value=5;0;);console.log(value,arg)})(1);(function(){console.log("before");for(var value=5;0;);console.log(value)})();
```

## prints {"mode":"minify","sourceType":"script","mangle":false,"compress":{},"format":{"comments":{"fixture":"everyComment"}}}: code

```
/* matching outer */
(function(){var value=5;console.log(value)})();!function(){for(var value=/* matching initializer */5;0;);console.log(value)}(),function(){
/* nonmatching parameters */
for(var value=5;0;);console.log(value,1)}(),function(){console.log("before");
/* nonmatching earlier call */
for(var value=5;0;);console.log(value)}();
```

## prints {"mode":"minify","sourceType":"script","mangle":false,"compress":{},"format":{"comments":{"fixture":"noComment"}}}: code

```
!function(){console.log(5)}(),function(){console.log(5)}(),function(){var value=5;console.log(value,1)}(),function(){console.log("before");var value=5;console.log(value)}();
```

## prints {"mode":"minify","sourceType":"script","mangle":true,"compress":{},"format":{"comments":{"fixture":"everyComment"}}}: code

```
/* matching outer */
(function(){var o=5;console.log(o)})();!function(){for(var o=/* matching initializer */5;0;);console.log(o)}(),function(){
/* nonmatching parameters */
for(var l=5;0;);console.log(l,1)}(),function(){console.log("before");
/* nonmatching earlier call */
for(var o=5;0;);console.log(o)}();
```

## prints {"mode":"minify","sourceType":"script","mangle":true,"compress":{},"format":{"comments":{"fixture":"noComment"}}}: code

```
!function(){console.log(5)}(),function(){console.log(5)}(),function(){var l=5;console.log(l,1)}(),function(){console.log("before");var o=5;console.log(o)}();
```

## prints {"mode":"minify","sourceType":"module","mangle":false,"compress":{},"format":{"comments":{"fixture":"everyComment"}}}: code

```
/* matching outer */
(function(){var value=5;console.log(value)})();for(var value=/* matching initializer */5;0;);console.log(value),function(){
/* nonmatching parameters */
for(var value=5;0;);console.log(value,1)}(),function(){console.log("before");
/* nonmatching earlier call */
for(var value=5;0;);console.log(value)}();
```

## prints {"mode":"minify","sourceType":"module","mangle":false,"compress":{},"format":{"comments":{"fixture":"noComment"}}}: code

```
console.log(5),function(){console.log(5)}(),function(){var value=5;console.log(value,1)}(),function(){console.log("before");var value=5;console.log(value)}();
```

## prints {"mode":"minify","sourceType":"module","mangle":true,"compress":{},"format":{"comments":{"fixture":"everyComment"}}}: code

```
/* matching outer */
(function(){var o=5;console.log(o)})();for(var o=/* matching initializer */5;0;);console.log(o),function(){
/* nonmatching parameters */
for(var l=5;0;);console.log(l,1)}(),function(){console.log("before");
/* nonmatching earlier call */
for(var o=5;0;);console.log(o)}();
```

## prints {"mode":"minify","sourceType":"module","mangle":true,"compress":{},"format":{"comments":{"fixture":"noComment"}}}: code

```
console.log(5),function(){console.log(5)}(),function(){var l=5;console.log(l,1)}(),function(){console.log("before");var o=5;console.log(o)}();
```

## prints {"mode":"copy"}: code

```
/* matching outer */
(function () {
	for (var value = 5; 0;);
	console.log(value);
})();
(function () {
	for (var value = /* matching initializer */ 5; 0;);
	console.log(value);
})();
(function (arg) {
	/* nonmatching parameters */
	for (var value = 5; 0;);
	console.log(value, arg);
})(1);
(function () {
	console.log("before");
	/* nonmatching earlier call */
	for (var value = 5; 0;);
	console.log(value);
})();

```
