## tokenizes: tokens

```
function[0,8] name[9,24] ([24,25] name[25,26] ,[26,27] name[28,29] ,[29,30] name[31,32] ,[32,33] name[34,35] ,[35,36] name[37,38] )[38,39] {[40,41] if[43,45] ([46,47] ([47,48] name[48,49] ([49,50] )[50,51] ,[51,52] !/~[53,54] name[54,55] ([55,56] name[56,57] in[58,60] regexp[61,65|62,64]=/'x/ )[65,66] ?[67,68] name[69,70] ([70,71] )[71,72] :[73,74] num[75,76] ,[76,77] !/~[78,79] name[79,80] ([80,81] name[81,82] in[83,85] regexp[86,90|87,89]=/'x/ )[90,91] )[91,92] )[92,93] name[94,95] ([95,96] )[96,97] ;[97,98] }[99,100] var[101,104] name[105,109] =[110,111] [[112,113] ][113,114] ;[114,115] name[116,131] ([131,132] function[134,142] ([143,144] )[144,145] {[146,147] }[147,148] ,[148,149] function[151,159] ([160,161] )[161,162] {[163,164] return[167,173] num[174,175] ;[175,176] }[178,179] ,[179,180] function[182,190] ([191,192] )[192,193] {[194,195] return[198,204] num[205,206] ;[206,207] }[209,210] ,[210,211] function[213,221] ([222,223] )[223,224] {[225,226] name[229,233] .[233,234] name[234,238] ([238,239] string[239,242|240,241]="k" )[242,243] ;[243,244] }[246,247] ,[247,248] string[250,253|251,252]="q" )[254,255] ;[255,256] name[257,264] .[264,265] name[265,268] ([268,269] name[269,273] .[273,274] name[274,278] ([278,279] )[279,280] )[280,281] ;[281,282] end=283
```

## parses: tree

```
Program[0,283] sourceType="module"
  body[0]: FunctionDeclaration[0,100]
    id: Identifier[9,24] name="negationAfterIn"
    params[0]: Identifier[25,26] name="a"
    params[1]: Identifier[28,29] name="b"
    params[2]: Identifier[31,32] name="c"
    params[3]: Identifier[34,35] name="k"
    params[4]: Identifier[37,38] name="x"
    body: BlockStatement[40,100]
      body: IfStatement[43,98]
        test: SequenceExpression[48,91]
          expressions[0]: CallExpression[48,51]
            callee: Identifier[48,49] name="a"
          expressions[1]: ConditionalExpression[53,76]
            test: UnaryExpression[53,66] prefix operator="!"
              argument: CallExpression[54,66]
                callee: Identifier[54,55] name="b"
                arguments: BinaryExpression[56,65] operator="in"
                  left: Identifier[56,57] name="x"
                  right: Literal[61,65] raw="/'x/"
            consequent: CallExpression[69,72]
              callee: Identifier[69,70] name="k"
            alternate: Literal[75,76] value=0 raw="0"
          expressions[2]: UnaryExpression[78,91] prefix operator="!"
            argument: CallExpression[79,91]
              callee: Identifier[79,80] name="c"
              arguments: BinaryExpression[81,90] operator="in"
                left: Identifier[81,82] name="x"
                right: Literal[86,90] raw="/'x/"
        consequent: ExpressionStatement[94,98]
          expression: CallExpression[94,97]
            callee: Identifier[94,95] name="k"
  body[1]: VariableDeclaration[101,115] kind="var"
    declarations: VariableDeclarator[105,114]
      id: Identifier[105,109] name="kept"
      init: ArrayExpression[112,114]
  body[2]: ExpressionStatement[116,256]
    expression: CallExpression[116,255]
      callee: Identifier[116,131] name="negationAfterIn"
      arguments[0]: FunctionExpression[134,148]
        body: BlockStatement[146,148]
      arguments[1]: FunctionExpression[151,179]
        body: BlockStatement[163,179]
          body: ReturnStatement[167,176]
            argument: Literal[174,175] value=0 raw="0"
      arguments[2]: FunctionExpression[182,210]
        body: BlockStatement[194,210]
          body: ReturnStatement[198,207]
            argument: Literal[205,206] value=0 raw="0"
      arguments[3]: FunctionExpression[213,247]
        body: BlockStatement[225,247]
          body: ExpressionStatement[229,244]
            expression: CallExpression[229,243]
              callee: MemberExpression[229,238]
                object: Identifier[229,233] name="kept"
                property: Identifier[234,238] name="push"
              arguments: Literal[239,242] value="k" raw="\"k\""
      arguments[4]: Literal[250,253] value="q" raw="\"q\""
  body[3]: ExpressionStatement[257,282]
    expression: CallExpression[257,281]
      callee: MemberExpression[257,268]
        object: Identifier[257,264] name="console"
        property: Identifier[265,268] name="log"
      arguments: CallExpression[269,280]
        callee: MemberExpression[269,278]
          object: Identifier[269,273] name="kept"
          property: Identifier[274,278] name="join"
```

## prints {"mode":"beautify"}: code

```
function negationAfterIn(a, b, c, k, x) {
  if (a(), !b(x in /'x/) ? k() : 0, !c(x in /'x/)) k();
}
var kept = [];
negationAfterIn(
  function () {},
  function () {
    return 0;
  },
  function () {
    return 0;
  },
  function () {
    kept.push("k");
  },
  "q"
);
console.log(kept.join());
```

## prints {"mode":"minify"}: code

```
function negationAfterIn(a,b,c,k,x){if(a(),!b(x in/'x/)?k():0,!c(x in/'x/))k()}var kept=[];negationAfterIn(function(){},function(){return 0},function(){return 0},function(){kept.push("k")},"q");console.log(kept.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function negationAfterIn(n,t,i,o,e){n(),!t(e in/'x/)&&o(),i(e in/'x/)||o()}var kept=[];negationAfterIn(function(){},function(){return 0},function(){return 0},function(){kept.push("k")},"q"),console.log(kept.join());
```

## prints {"mode":"copy"}: code

```
function negationAfterIn(a, b, c, k, x) {
	if ((a(), !b(x in /'x/) ? k() : 0, !c(x in /'x/))) k();
}
var kept = [];
negationAfterIn(
	function () {},
	function () {
		return 0;
	},
	function () {
		return 0;
	},
	function () {
		kept.push("k");
	},
	"q"
);
console.log(kept.join());

```
