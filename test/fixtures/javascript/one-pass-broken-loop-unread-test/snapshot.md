## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,28] ([28,29] )[29,30] {[31,32] return[34,40] ++/--[41,43] name[43,48] ;[48,49] }[50,51] for[52,55] ([56,57] ;[59,60] ([62,63] function[63,71] ([72,73] )[73,74] {[75,76] name[79,86] .[86,87] name[87,90] ([90,91] string[91,101|92,100]="for test" ,[101,102] name[103,108] )[108,109] ;[109,110] }[112,113] )[113,114] ([114,115] )[115,116] ;[116,117] )[119,120] break[122,127] ;[127,128] while[129,134] ([135,136] ([138,139] function[139,147] ([148,149] )[149,150] {[151,152] name[155,162] .[162,163] name[163,166] ([166,167] string[167,179|168,178]="while test" ,[179,180] name[181,185] ([185,186] )[186,187] )[187,188] ;[188,189] return[192,198] num[199,200] ;[200,201] }[203,204] )[204,205] ([205,206] )[206,207] )[208,209] break[211,216] ;[216,217] for[218,221] ([222,223] ([225,226] function[226,234] ([235,236] )[236,237] {[238,239] name[242,246] ([246,247] )[247,248] ;[248,249] }[251,252] )[252,253] ([253,254] )[254,255] ;[255,256] name[258,262] ([262,263] )[263,264] ;[264,265] )[267,268] break[270,275] ;[275,276] for[277,280] ([281,282] var[284,287] name[288,289] =[290,291] num[292,293] ;[293,294] ([296,297] function[297,305] ([306,307] )[307,308] {[309,310] name[313,320] .[320,321] name[321,324] ([324,325] string[325,335|326,334]="declared" ,[335,336] name[337,338] )[338,339] ;[339,340] }[342,343] )[343,344] ([344,345] )[345,346] ;[346,347] )[349,350] break[352,357] ;[357,358] function[359,367] name[368,373] ([373,374] )[374,375] {[376,377] name[379,380] ([380,381] )[381,382] ;[382,383] for[385,388] ([389,390] ;[390,391] !/~[392,393] name[393,397] ([397,398] )[398,399] ;[399,400] )[401,402] break[403,408] ;[408,409] }[410,411] function[412,420] name[421,422] ([422,423] )[423,424] {[425,426] }[426,427] name[428,433] ([433,434] )[434,435] ;[435,436] name[437,444] .[444,445] name[445,448] ([448,449] name[449,454] )[454,455] ;[455,456] end=457
```

## parses: tree

```
Program[0,457] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="count"
      init: Literal[12,13] value=0 raw="0"
  body[1]: FunctionDeclaration[15,51]
    id: Identifier[24,28] name="step"
    body: BlockStatement[31,51]
      body: ReturnStatement[34,49]
        argument: UpdateExpression[41,48] prefix operator="++"
          argument: Identifier[43,48] name="count"
  body[2]: ForStatement[52,128]
    test: CallExpression[62,116]
      callee: FunctionExpression[63,113]
        body: BlockStatement[75,113]
          body: ExpressionStatement[79,110]
            expression: CallExpression[79,109]
              callee: MemberExpression[79,90]
                object: Identifier[79,86] name="console"
                property: Identifier[87,90] name="log"
              arguments[0]: Literal[91,101] value="for test" raw="\"for test\""
              arguments[1]: Identifier[103,108] name="count"
    body: BreakStatement[122,128]
  body[3]: WhileStatement[129,217]
    test: CallExpression[138,207]
      callee: FunctionExpression[139,204]
        body: BlockStatement[151,204]
          body[0]: ExpressionStatement[155,189]
            expression: CallExpression[155,188]
              callee: MemberExpression[155,166]
                object: Identifier[155,162] name="console"
                property: Identifier[163,166] name="log"
              arguments[0]: Literal[167,179] value="while test" raw="\"while test\""
              arguments[1]: CallExpression[181,187]
                callee: Identifier[181,185] name="step"
          body[1]: ReturnStatement[192,201]
            argument: Literal[199,200] value=1 raw="1"
    body: BreakStatement[211,217]
  body[4]: ForStatement[218,276]
    init: CallExpression[225,255]
      callee: FunctionExpression[226,252]
        body: BlockStatement[238,252]
          body: ExpressionStatement[242,249]
            expression: CallExpression[242,248]
              callee: Identifier[242,246] name="step"
    test: CallExpression[258,264]
      callee: Identifier[258,262] name="step"
    body: BreakStatement[270,276]
  body[5]: ForStatement[277,358]
    init: VariableDeclaration[284,293] kind="var"
      declarations: VariableDeclarator[288,293]
        id: Identifier[288,289] name="i"
        init: Literal[292,293] value=0 raw="0"
    test: CallExpression[296,346]
      callee: FunctionExpression[297,343]
        body: BlockStatement[309,343]
          body: ExpressionStatement[313,340]
            expression: CallExpression[313,339]
              callee: MemberExpression[313,324]
                object: Identifier[313,320] name="console"
                property: Identifier[321,324] name="log"
              arguments[0]: Literal[325,335] value="declared" raw="\"declared\""
              arguments[1]: Identifier[337,338] name="i"
    body: BreakStatement[352,358]
  body[6]: FunctionDeclaration[359,411]
    id: Identifier[368,373] name="inner"
    body: BlockStatement[376,411]
      body[0]: ExpressionStatement[379,383]
        expression: CallExpression[379,382]
          callee: Identifier[379,380] name="x"
      body[1]: ForStatement[385,409]
        test: UnaryExpression[392,399] prefix operator="!"
          argument: CallExpression[393,399]
            callee: Identifier[393,397] name="step"
        body: BreakStatement[403,409]
  body[7]: FunctionDeclaration[412,427]
    id: Identifier[421,422] name="x"
    body: BlockStatement[425,427]
  body[8]: ExpressionStatement[428,436]
    expression: CallExpression[428,435]
      callee: Identifier[428,433] name="inner"
  body[9]: ExpressionStatement[437,456]
    expression: CallExpression[437,455]
      callee: MemberExpression[437,448]
        object: Identifier[437,444] name="console"
        property: Identifier[445,448] name="log"
      arguments: Identifier[449,454] name="count"
```

## prints {"mode":"beautify"}: code

```
var count = 0;
function step() {
  return ++count;
}
for (
  ;function () {
    console.log("for test", count);
  }();
) break;
while (
  function () {
    console.log("while test", step());
    return 1;
  }()
) break;
for (
  function () {
    step();
  }(); step();
) break;
for (
  var i = 0; function () {
    console.log("declared", i);
  }();
) break;
function inner() {
  x();
  for (;!step();) break;
}
function x() {}
inner();
console.log(count);
```

## prints {"mode":"minify"}: code

```
var count=0;function step(){return++count}for(;function(){console.log("for test",count)}();)break;while(function(){console.log("while test",step());return 1}())break;for(function(){step()}();step();)break;for(var i=0;function(){console.log("declared",i)}();)break;function inner(){x();for(;!step();)break}function x(){}inner();console.log(count);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var count=0;function step(){return++count}console.log("for test",count),console.log("while test",step()),step(),step();for(var i=0;console.log("declared",i);)break;step(),console.log(count);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var count=0;function step(){return++count}console.log("for test",count),console.log("while test",step()),step(),step();for(var i=0;console.log("declared",i);)break;function inner(){x(),step()}function x(){}inner(),console.log(count);
```

## prints {"mode":"copy"}: code

```
var count = 0;
function step() {
	return ++count;
}
for (
	;
	(function () {
		console.log("for test", count);
	})();

)
	break;
while (
	(function () {
		console.log("while test", step());
		return 1;
	})()
)
	break;
for (
	(function () {
		step();
	})();
	step();

)
	break;
for (
	var i = 0;
	(function () {
		console.log("declared", i);
	})();

)
	break;
function inner() {
	x();
	for (; !step(); ) break;
}
function x() {}
inner();
console.log(count);

```
