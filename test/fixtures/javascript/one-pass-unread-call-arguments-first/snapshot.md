## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,23] ([23,24] name[24,29] )[29,30] {[31,32] name[34,41] .[41,42] name[42,45] ([45,46] string[46,51|47,50]="log" ,[51,52] name[53,58] )[58,59] ;[59,60] return[62,68] name[69,74] ;[74,75] }[76,77] ([78,79] function[79,87] ([88,89] )[89,90] {[91,92] name[94,95] =[96,97] num[98,99] +/-[100,101] name[102,103] ;[103,104] }[105,106] )[106,107] ([107,108] ([108,109] name[109,110] _=[111,113] num[114,115] )[115,116] )[116,117] ;[117,118] name[119,126] .[126,127] name[127,130] ([130,131] name[131,132] )[132,133] ;[133,134] !/~[135,136] ([136,137] function[137,145] ([146,147] name[147,153] )[153,154] {[155,156] name[158,159] ++/--[159,161] ;[161,162] }[163,164] )[164,165] ([165,166] name[166,169] ([169,170] name[170,171] )[171,172] ,[172,173] name[174,177] ([177,178] string[178,185|179,184]="extra" )[185,186] )[186,187] ;[187,188] name[189,196] .[196,197] name[197,200] ([200,201] name[201,202] )[202,203] ;[203,204] ([205,206] function[206,214] ([215,216] name[216,217] ,[217,218] name[219,220] )[220,221] {[222,223] name[225,226] _=[227,229] name[230,231] ;[231,232] if[234,236] ([237,238] name[238,239] </>/<=/>=[240,241] num[242,244] )[244,245] return[246,252] ;[252,253] name[255,256] _=[257,259] num[260,261] ;[261,262] }[263,264] )[264,265] ([265,266] name[266,269] ([269,270] num[270,271] )[271,272] ,[272,273] num[274,275] ,[275,276] name[277,280] ([280,281] num[281,282] )[282,283] )[283,284] ;[284,285] name[286,293] .[293,294] name[294,297] ([297,298] name[298,299] )[299,300] ;[300,301] ([302,303] function[303,311] ([312,313] )[313,314] {[315,316] name[318,325] .[325,326] name[326,329] ([329,330] name[330,339] .[339,340] name[340,346] )[346,347] ;[347,348] }[349,350] )[350,351] ([351,352] name[352,355] ([355,356] num[356,357] )[357,358] )[358,359] ;[359,360] for[361,364] ([365,366] var[366,369] name[370,371] =[372,373] num[374,375] ;[375,376] name[377,378] </>/<=/>=[379,380] num[381,382] ;[382,383] ([384,385] function[385,393] ([394,395] )[395,396] {[397,398] name[400,401] ++/--[401,403] ;[403,404] }[405,406] )[406,407] ([407,408] name[408,411] ([411,412] name[412,413] )[413,414] )[414,415] )[415,416] ;[416,417] name[418,421] ([421,422] string[422,430|423,429]="before" )[430,431] ;[431,432] ([433,434] function[434,442] ([443,444] )[444,445] {[446,447] name[449,452] ([452,453] string[453,459|454,458]="body" )[459,460] ;[460,461] }[462,463] )[463,464] ([464,465] ([465,466] name[466,469] ([469,470] string[470,477|471,476]="first" )[477,478] ,[478,479] name[480,483] ([483,484] string[484,492|485,491]="second" )[492,493] )[493,494] ,[494,495] num[496,497] )[497,498] ;[498,499] name[500,503] ([503,504] string[504,511|505,510]="after" )[511,512] ;[512,513] end=514
```

## parses: tree

```
Program[0,514] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="c"
      init: Literal[8,9] value=0 raw="0"
  body[1]: FunctionDeclaration[11,77]
    id: Identifier[20,23] name="log"
    params: Identifier[24,29] name="value"
    body: BlockStatement[31,77]
      body[0]: ExpressionStatement[34,60]
        expression: CallExpression[34,59]
          callee: MemberExpression[34,45]
            object: Identifier[34,41] name="console"
            property: Identifier[42,45] name="log"
          arguments[0]: Literal[46,51] value="log" raw="\"log\""
          arguments[1]: Identifier[53,58] name="value"
      body[1]: ReturnStatement[62,75]
        argument: Identifier[69,74] name="value"
  body[2]: ExpressionStatement[78,118]
    expression: CallExpression[78,117]
      callee: FunctionExpression[79,106]
        body: BlockStatement[91,106]
          body: ExpressionStatement[94,104]
            expression: AssignmentExpression[94,103] operator="="
              left: Identifier[94,95] name="c"
              right: BinaryExpression[98,103] operator="+"
                left: Literal[98,99] value=1 raw="1"
                right: Identifier[102,103] name="c"
      arguments: AssignmentExpression[109,115] operator="+="
        left: Identifier[109,110] name="c"
        right: Literal[114,115] value=1 raw="1"
  body[3]: ExpressionStatement[119,134]
    expression: CallExpression[119,133]
      callee: MemberExpression[119,130]
        object: Identifier[119,126] name="console"
        property: Identifier[127,130] name="log"
      arguments: Identifier[131,132] name="c"
  body[4]: ExpressionStatement[135,188]
    expression: UnaryExpression[135,187] prefix operator="!"
      argument: CallExpression[136,187]
        callee: FunctionExpression[137,164]
          params: Identifier[147,153] name="unused"
          body: BlockStatement[155,164]
            body: ExpressionStatement[158,162]
              expression: UpdateExpression[158,161] operator="++"
                argument: Identifier[158,159] name="c"
        arguments[0]: CallExpression[166,172]
          callee: Identifier[166,169] name="log"
          arguments: Identifier[170,171] name="c"
        arguments[1]: CallExpression[174,186]
          callee: Identifier[174,177] name="log"
          arguments: Literal[178,185] value="extra" raw="\"extra\""
  body[5]: ExpressionStatement[189,204]
    expression: CallExpression[189,203]
      callee: MemberExpression[189,200]
        object: Identifier[189,196] name="console"
        property: Identifier[197,200] name="log"
      arguments: Identifier[201,202] name="c"
  body[6]: ExpressionStatement[205,285]
    expression: CallExpression[205,284]
      callee: FunctionExpression[206,264]
        params[0]: Identifier[216,217] name="b"
        params[1]: Identifier[219,220] name="d"
        body: BlockStatement[222,264]
          body[0]: ExpressionStatement[225,232]
            expression: AssignmentExpression[225,231] operator="+="
              left: Identifier[225,226] name="c"
              right: Identifier[230,231] name="d"
          body[1]: IfStatement[234,253]
            test: BinaryExpression[238,244] operator=">"
              left: Identifier[238,239] name="c"
              right: Literal[242,244] value=10 raw="10"
            consequent: ReturnStatement[246,253]
          body[2]: ExpressionStatement[255,262]
            expression: AssignmentExpression[255,261] operator="*="
              left: Identifier[255,256] name="c"
              right: Literal[260,261] value=2 raw="2"
      arguments[0]: CallExpression[266,272]
        callee: Identifier[266,269] name="log"
        arguments: Literal[270,271] value=1 raw="1"
      arguments[1]: Literal[274,275] value=3 raw="3"
      arguments[2]: CallExpression[277,283]
        callee: Identifier[277,280] name="log"
        arguments: Literal[281,282] value=2 raw="2"
  body[7]: ExpressionStatement[286,301]
    expression: CallExpression[286,300]
      callee: MemberExpression[286,297]
        object: Identifier[286,293] name="console"
        property: Identifier[294,297] name="log"
      arguments: Identifier[298,299] name="c"
  body[8]: ExpressionStatement[302,360]
    expression: CallExpression[302,359]
      callee: FunctionExpression[303,350]
        body: BlockStatement[315,350]
          body: ExpressionStatement[318,348]
            expression: CallExpression[318,347]
              callee: MemberExpression[318,329]
                object: Identifier[318,325] name="console"
                property: Identifier[326,329] name="log"
              arguments: MemberExpression[330,346]
                object: Identifier[330,339] name="arguments"
                property: Identifier[340,346] name="length"
      arguments: CallExpression[352,358]
        callee: Identifier[352,355] name="log"
        arguments: Literal[356,357] value=4 raw="4"
  body[9]: ForStatement[361,417]
    init: VariableDeclaration[366,375] kind="var"
      declarations: VariableDeclarator[370,375]
        id: Identifier[370,371] name="i"
        init: Literal[374,375] value=0 raw="0"
    test: BinaryExpression[377,382] operator="<"
      left: Identifier[377,378] name="i"
      right: Literal[381,382] value=2 raw="2"
    update: CallExpression[384,415]
      callee: FunctionExpression[385,406]
        body: BlockStatement[397,406]
          body: ExpressionStatement[400,404]
            expression: UpdateExpression[400,403] operator="++"
              argument: Identifier[400,401] name="i"
      arguments: CallExpression[408,414]
        callee: Identifier[408,411] name="log"
        arguments: Identifier[412,413] name="i"
    body: EmptyStatement[416,417]
  body[10]: ExpressionStatement[418,432]
    expression: CallExpression[418,431]
      callee: Identifier[418,421] name="log"
      arguments: Literal[422,430] value="before" raw="\"before\""
  body[11]: ExpressionStatement[433,499]
    expression: CallExpression[433,498]
      callee: FunctionExpression[434,463]
        body: BlockStatement[446,463]
          body: ExpressionStatement[449,461]
            expression: CallExpression[449,460]
              callee: Identifier[449,452] name="log"
              arguments: Literal[453,459] value="body" raw="\"body\""
      arguments[0]: SequenceExpression[466,493]
        expressions[0]: CallExpression[466,478]
          callee: Identifier[466,469] name="log"
          arguments: Literal[470,477] value="first" raw="\"first\""
        expressions[1]: CallExpression[480,493]
          callee: Identifier[480,483] name="log"
          arguments: Literal[484,492] value="second" raw="\"second\""
      arguments[1]: Literal[496,497] value=1 raw="1"
  body[12]: ExpressionStatement[500,513]
    expression: CallExpression[500,512]
      callee: Identifier[500,503] name="log"
      arguments: Literal[504,511] value="after" raw="\"after\""
```

## prints {"mode":"beautify"}: code

```
var c = 0;
function log(value) {
  console.log("log", value);
  return value;
}
(
  function () {
    c = 1 + c;
  }
)(c += 1);
console.log(c);
!function (unused) {
  c++;
}(log(c), log("extra"));
console.log(c);
(
  function (b, d) {
    c += d;
    if (c > 10) return;
    c *= 2;
  }
)(log(1), 3, log(2));
console.log(c);
(
  function () {
    console.log(arguments.length);
  }
)(log(4));
for (
  var i = 0; i < 2; function () {
    i++;
  }(log(i))
) ;
log("before");
(
  function () {
    log("body");
  }
)((log("first"), log("second")), 1);
log("after");
```

## prints {"mode":"minify"}: code

```
var c=0;function log(value){console.log("log",value);return value}(function(){c=1+c})(c+=1);console.log(c);!function(unused){c++}(log(c),log("extra"));console.log(c);(function(b,d){c+=d;if(c>10)return;c*=2})(log(1),3,log(2));console.log(c);(function(){console.log(arguments.length)})(log(4));for(var i=0;i<2;function(){i++}(log(i)));log("before");(function(){log("body")})((log("first"),log("second")),1);log("after");
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var c=0;function log(value){return console.log("log",value),value}c+=1,c=1+c,console.log(c),log(c),log("extra"),c++,console.log(c),function(){c+=3,c>10||(c*=2)}(log(1),log(2)),console.log(c),function(){console.log(arguments.length)}(log(4));for(var i=0;i<2;log(i),i++);log("before"),log("first"),log("second"),log("body"),log("after");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var c=0;function log(value){return console.log("log",value),value}c+=1,c=1+c,console.log(c),log(c),log("extra"),c++,console.log(c),function(){c+=3,c>10||(c*=2)}(log(1),log(2)),console.log(c),function(){console.log(arguments.length)}(log(4));for(var i=0;i<2;log(i),i++);log("before"),log("first"),log("second"),log("body"),log("after");
```

## prints {"mode":"copy"}: code

```
var c = 0;
function log(value) {
	console.log("log", value);
	return value;
}
(function () {
	c = 1 + c;
})((c += 1));
console.log(c);
!(function (unused) {
	c++;
})(log(c), log("extra"));
console.log(c);
(function (b, d) {
	c += d;
	if (c > 10) return;
	c *= 2;
})(log(1), 3, log(2));
console.log(c);
(function () {
	console.log(arguments.length);
})(log(4));
for (var i = 0; i < 2; (function () {
	i++;
})(log(i)));
log("before");
(function () {
	log("body");
})((log("first"), log("second")), 1);
log("after");

```
