## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] var[14,17] name[18,19] =[20,21] {[22,23] name[25,32] :[32,33] function[34,42] ([43,44] )[44,45] {[46,47] name[50,53] .[53,54] name[54,58] ([58,59] string[59,68|60,67]="valueOf" )[68,69] ;[69,70] return[73,79] num[80,81] ;[81,82] }[84,85] }[86,87] ;[87,88] +/-[89,90] ([90,91] function[91,99] ([100,101] )[101,102] {[103,104] return[106,112] num[113,114] ;[114,115] }[116,117] )[117,118] ([118,119] name[119,122] .[122,123] name[123,127] ([127,128] num[128,129] )[129,130] )[130,131] ;[131,132] +/-[133,134] ([134,135] function[135,143] ([144,145] )[145,146] {[147,148] return[150,156] string[157,160|158,159]="x" ;[160,161] }[162,163] )[163,164] ([164,165] name[165,168] .[168,169] name[169,173] ([173,174] num[174,175] )[175,176] )[176,177] ;[177,178] !/~[179,180] ([180,181] function[181,189] ([190,191] name[191,192] )[192,193] {[194,195] return[197,203] name[204,205] ;[205,206] }[207,208] )[208,209] ([209,210] num[210,211] ,[211,212] name[213,216] .[216,217] name[217,221] ([221,222] num[222,223] )[223,224] )[224,225] ;[225,226] +/-[227,228] ([228,229] function[229,237] ([238,239] name[239,240] ,[240,241] name[242,243] )[243,244] {[245,246] return[248,254] name[255,256] ;[256,257] }[258,259] )[259,260] ([260,261] num[261,262] ,[262,263] name[264,267] .[267,268] name[268,272] ([272,273] num[273,274] )[274,275] )[275,276] ;[276,277] +/-[278,279] ([279,280] function[280,288] ([289,290] name[290,291] )[291,292] {[293,294] return[296,302] name[303,304] ;[304,305] }[306,307] )[307,308] ([308,309] name[309,310] ,[310,311] name[312,315] .[315,316] name[316,320] ([320,321] num[321,322] )[322,323] )[323,324] ;[324,325] +/-[326,327] ([327,328] function[328,336] ([337,338] )[338,339] {[340,341] return[343,349] name[350,351] ;[351,352] }[353,354] )[354,355] ([355,356] name[356,359] .[359,360] name[360,364] ([364,365] num[365,366] )[366,367] )[367,368] ;[368,369] try[370,373] {[374,375] +/-[377,378] ([378,379] function[379,387] ([388,389] )[389,390] {[391,392] return[395,401] num[402,404]=1n ;[404,405] }[407,408] )[408,409] ([409,410] name[410,413] .[413,414] name[414,418] ([418,419] num[419,420] )[420,421] )[421,422] ;[422,423] }[424,425] catch[426,431] ([432,433] name[433,434] )[434,435] {[436,437] name[439,442] .[442,443] name[443,447] ([447,448] name[448,449] .[449,450] name[450,454] )[454,455] ;[455,456] }[457,458] +/-[459,460] ([460,461] function[461,469] *[469,470] ([471,472] )[472,473] {[474,475] return[477,483] num[484,485] ;[485,486] }[487,488] )[488,489] ([489,490] name[490,493] .[493,494] name[494,498] ([498,499] num[499,500] )[500,501] )[501,502] ;[502,503] +/-[504,505] ([505,506] name[506,511] function[512,520] ([521,522] )[522,523] {[524,525] return[527,533] num[534,535] ;[535,536] }[537,538] )[538,539] ([539,540] name[540,543] .[543,544] name[544,548] ([548,549] num[549,550] )[550,551] )[551,552] ;[552,553] name[554,561] .[561,562] name[562,565] ([565,566] name[566,569] .[569,570] name[570,574] ([574,575] )[575,576] )[576,577] ;[577,578] comment[579,637|581,637|579,581]// var[638,641] name[642,651] =[652,653] [[654,655] ][655,656] ;[656,657] +/-[658,659] ([659,660] ([660,661] name[661,662] ,[662,663] name[664,665] )[665,666] =>[667,669] name[670,671] )[671,672] ([672,673] ...[675,678] [[678,679] num[682,683] ,[683,684] {[687,688] name[692,699] ([699,700] )[700,701] {[702,703] name[708,717] .[717,718] name[718,722] ([722,723] string[723,732|724,731]="valueOf" )[732,733] ;[733,734] return[739,745] num[746,747] ;[747,748] }[752,753] }[756,757] ][759,760] )[761,762] ;[762,763] name[764,771] .[771,772] name[772,775] ([775,776] name[776,785] .[785,786] name[786,790] ([790,791] )[791,792] )[792,793] ;[793,794] end=795
```

## parses: tree

```
Program[0,795] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: VariableDeclaration[14,88] kind="var"
    declarations: VariableDeclarator[18,87]
      id: Identifier[18,19] name="b"
      init: ObjectExpression[22,87]
        properties: Property[25,85] kind="init"
          key: Identifier[25,32] name="valueOf"
          value: FunctionExpression[34,85]
            body: BlockStatement[46,85]
              body[0]: ExpressionStatement[50,70]
                expression: CallExpression[50,69]
                  callee: MemberExpression[50,58]
                    object: Identifier[50,53] name="log"
                    property: Identifier[54,58] name="push"
                  arguments: Literal[59,68] value="valueOf" raw="\"valueOf\""
              body[1]: ReturnStatement[73,82]
                argument: Literal[80,81] value=1 raw="1"
  body[2]: ExpressionStatement[89,132]
    expression: UnaryExpression[89,131] prefix operator="+"
      argument: CallExpression[90,131]
        callee: FunctionExpression[91,117]
          body: BlockStatement[103,117]
            body: ReturnStatement[106,115]
              argument: Literal[113,114] value=1 raw="1"
        arguments: CallExpression[119,130]
          callee: MemberExpression[119,127]
            object: Identifier[119,122] name="log"
            property: Identifier[123,127] name="push"
          arguments: Literal[128,129] value=1 raw="1"
  body[3]: ExpressionStatement[133,178]
    expression: UnaryExpression[133,177] prefix operator="-"
      argument: CallExpression[134,177]
        callee: FunctionExpression[135,163]
          body: BlockStatement[147,163]
            body: ReturnStatement[150,161]
              argument: Literal[157,160] value="x" raw="\"x\""
        arguments: CallExpression[165,176]
          callee: MemberExpression[165,173]
            object: Identifier[165,168] name="log"
            property: Identifier[169,173] name="push"
          arguments: Literal[174,175] value=2 raw="2"
  body[4]: ExpressionStatement[179,226]
    expression: UnaryExpression[179,225] prefix operator="~"
      argument: CallExpression[180,225]
        callee: FunctionExpression[181,208]
          params: Identifier[191,192] name="a"
          body: BlockStatement[194,208]
            body: ReturnStatement[197,206]
              argument: Identifier[204,205] name="a"
        arguments[0]: Literal[210,211] value=2 raw="2"
        arguments[1]: CallExpression[213,224]
          callee: MemberExpression[213,221]
            object: Identifier[213,216] name="log"
            property: Identifier[217,221] name="push"
          arguments: Literal[222,223] value=3 raw="3"
  body[5]: ExpressionStatement[227,277]
    expression: UnaryExpression[227,276] prefix operator="+"
      argument: CallExpression[228,276]
        callee: FunctionExpression[229,259]
          params[0]: Identifier[239,240] name="a"
          params[1]: Identifier[242,243] name="c"
          body: BlockStatement[245,259]
            body: ReturnStatement[248,257]
              argument: Identifier[255,256] name="c"
        arguments[0]: Literal[261,262] value=1 raw="1"
        arguments[1]: CallExpression[264,275]
          callee: MemberExpression[264,272]
            object: Identifier[264,267] name="log"
            property: Identifier[268,272] name="push"
          arguments: Literal[273,274] value=4 raw="4"
  body[6]: ExpressionStatement[278,325]
    expression: UnaryExpression[278,324] prefix operator="+"
      argument: CallExpression[279,324]
        callee: FunctionExpression[280,307]
          params: Identifier[290,291] name="a"
          body: BlockStatement[293,307]
            body: ReturnStatement[296,305]
              argument: Identifier[303,304] name="a"
        arguments[0]: Identifier[309,310] name="b"
        arguments[1]: CallExpression[312,323]
          callee: MemberExpression[312,320]
            object: Identifier[312,315] name="log"
            property: Identifier[316,320] name="push"
          arguments: Literal[321,322] value=5 raw="5"
  body[7]: ExpressionStatement[326,369]
    expression: UnaryExpression[326,368] prefix operator="+"
      argument: CallExpression[327,368]
        callee: FunctionExpression[328,354]
          body: BlockStatement[340,354]
            body: ReturnStatement[343,352]
              argument: Identifier[350,351] name="b"
        arguments: CallExpression[356,367]
          callee: MemberExpression[356,364]
            object: Identifier[356,359] name="log"
            property: Identifier[360,364] name="push"
          arguments: Literal[365,366] value=6 raw="6"
  body[8]: TryStatement[370,458]
    block: BlockStatement[374,425]
      body: ExpressionStatement[377,423]
        expression: UnaryExpression[377,422] prefix operator="+"
          argument: CallExpression[378,422]
            callee: FunctionExpression[379,408]
              body: BlockStatement[391,408]
                body: ReturnStatement[395,405]
                  argument: Literal[402,404] value=1n raw="1n"
            arguments: CallExpression[410,421]
              callee: MemberExpression[410,418]
                object: Identifier[410,413] name="log"
                property: Identifier[414,418] name="push"
              arguments: Literal[419,420] value=7 raw="7"
    handler: CatchClause[426,458]
      param: Identifier[433,434] name="e"
      body: BlockStatement[436,458]
        body: ExpressionStatement[439,456]
          expression: CallExpression[439,455]
            callee: MemberExpression[439,447]
              object: Identifier[439,442] name="log"
              property: Identifier[443,447] name="push"
            arguments: MemberExpression[448,454]
              object: Identifier[448,449] name="e"
              property: Identifier[450,454] name="name"
  body[9]: ExpressionStatement[459,503]
    expression: UnaryExpression[459,502] prefix operator="+"
      argument: CallExpression[460,502]
        callee: FunctionExpression[461,488] generator
          body: BlockStatement[474,488]
            body: ReturnStatement[477,486]
              argument: Literal[484,485] value=1 raw="1"
        arguments: CallExpression[490,501]
          callee: MemberExpression[490,498]
            object: Identifier[490,493] name="log"
            property: Identifier[494,498] name="push"
          arguments: Literal[499,500] value=8 raw="8"
  body[10]: ExpressionStatement[504,553]
    expression: UnaryExpression[504,552] prefix operator="+"
      argument: CallExpression[505,552]
        callee: FunctionExpression[506,538] async
          body: BlockStatement[524,538]
            body: ReturnStatement[527,536]
              argument: Literal[534,535] value=1 raw="1"
        arguments: CallExpression[540,551]
          callee: MemberExpression[540,548]
            object: Identifier[540,543] name="log"
            property: Identifier[544,548] name="push"
          arguments: Literal[549,550] value=9 raw="9"
  body[11]: ExpressionStatement[554,578]
    expression: CallExpression[554,577]
      callee: MemberExpression[554,565]
        object: Identifier[554,561] name="console"
        property: Identifier[562,565] name="log"
      arguments: CallExpression[566,576]
        callee: MemberExpression[566,574]
          object: Identifier[566,569] name="log"
          property: Identifier[570,574] name="join"
  body[12]: VariableDeclaration[638,657] kind="var"
    declarations: VariableDeclarator[642,656]
      id: Identifier[642,651] name="spreadLog"
      init: ArrayExpression[654,656]
  body[13]: ExpressionStatement[658,763]
    expression: UnaryExpression[658,762] prefix operator="+"
      argument: CallExpression[659,762]
        callee: ArrowFunctionExpression[660,671] expression
          params[0]: Identifier[661,662] name="a"
          params[1]: Identifier[664,665] name="b"
          body: Identifier[670,671] name="b"
        arguments: SpreadElement[675,760]
          argument: ArrayExpression[678,760]
            elements[0]: Literal[682,683] value=1 raw="1"
            elements[1]: ObjectExpression[687,757]
              properties: Property[692,753] method kind="init"
                key: Identifier[692,699] name="valueOf"
                value: FunctionExpression[699,753]
                  body: BlockStatement[702,753]
                    body[0]: ExpressionStatement[708,734]
                      expression: CallExpression[708,733]
                        callee: MemberExpression[708,722]
                          object: Identifier[708,717] name="spreadLog"
                          property: Identifier[718,722] name="push"
                        arguments: Literal[723,732] value="valueOf" raw="\"valueOf\""
                    body[1]: ReturnStatement[739,748]
                      argument: Literal[746,747] value=2 raw="2"
  body[14]: ExpressionStatement[764,794]
    expression: CallExpression[764,793]
      callee: MemberExpression[764,775]
        object: Identifier[764,771] name="console"
        property: Identifier[772,775] name="log"
      arguments: CallExpression[776,792]
        callee: MemberExpression[776,790]
          object: Identifier[776,785] name="spreadLog"
          property: Identifier[786,790] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
var b =
  {
    valueOf: function() {
      log.push("valueOf");
      return 1;
    }
  };
+function() {
  return 1;
}(log.push(1));
-function() {
  return "x";
}(log.push(2));
~function(a) {
  return a;
}(2, log.push(3));
+function(a, c) {
  return c;
}(1, log.push(4));
+function(a) {
  return a;
}(b, log.push(5));
+function() {
  return b;
}(log.push(6));
try {
  +function() {
    return 1n;
  }(log.push(7));
} catch (e) {
  log.push(e.name);
}
+function*() {
  return 1;
}(log.push(8));
+async function() {
  return 1;
}(log.push(9));
console.log(log.join());
var spreadLog = [];
+((a, b) => b)(
  ...[
    1,
    {
      valueOf() {
        spreadLog.push("valueOf");
        return 2;
      }
    }
  ]
);
console.log(spreadLog.join());
```

## prints {"mode":"minify"}: code

```
var log=[];var b={valueOf:function(){log.push("valueOf");return 1}};+function(){return 1}(log.push(1));-function(){return"x"}(log.push(2));~function(a){return a}(2,log.push(3));+function(a,c){return c}(1,log.push(4));+function(a){return a}(b,log.push(5));+function(){return b}(log.push(6));try{+function(){return 1n}(log.push(7))}catch(e){log.push(e.name)}+function*(){return 1}(log.push(8));+async function(){return 1}(log.push(9));console.log(log.join());var spreadLog=[];+((a,b)=>b)(...[1,{valueOf(){spreadLog.push("valueOf");return 2}}]);console.log(spreadLog.join());
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
var n=[],u={valueOf:function(){return n.push("valueOf"),1}};n.push(1),n.push(2),n.push(3),+function(n,u){return u}(1,n.push(4)),+function(n){return n}(u,n.push(5)),+function(){return u}(n.push(6));try{+function(){return 1n}(n.push(7))}catch(u){n.push(u.name)}+function*(){return 1}(n.push(8)),+async function(){return 1}(n.push(9)),console.log(n.join());var o=[];+((n,u)=>u)(1,{valueOf:()=>(o.push("valueOf"),2)}),console.log(o.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[],b={valueOf:function(){return log.push("valueOf"),1}};log.push(1),log.push(2),log.push(3),+function(a,c){return c}(1,log.push(4)),+function(a){return a}(b,log.push(5)),+function(){return b}(log.push(6));try{+function(){return 1n}(log.push(7))}catch(e){log.push(e.name)}+function*(){return 1}(log.push(8)),+async function(){return 1}(log.push(9)),console.log(log.join());var spreadLog=[];+((a,b)=>b)(1,{valueOf:()=>(spreadLog.push("valueOf"),2)}),console.log(spreadLog.join());
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
var log=[],b={valueOf:function(){return log.push("valueOf"),1}};log.push(1),log.push(2),log.push(3),+function(a,c){return c}(1,log.push(4)),+function(a){return a}(b,log.push(5)),+function(){return b}(log.push(6));try{+function(){return 1n}(log.push(7))}catch(e){log.push(e.name)}+function*(){return 1}(log.push(8)),+async function(){return 1}(log.push(9)),console.log(log.join());var spreadLog=[];+((a,b)=>b)(1,{valueOf:()=>(spreadLog.push("valueOf"),2)}),console.log(spreadLog.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
var b = {
	valueOf: function () {
		log.push("valueOf");
		return 1;
	}
};
+(function () {
	return 1;
})(log.push(1));
-(function () {
	return "x";
})(log.push(2));
~(function (a) {
	return a;
})(2, log.push(3));
+(function (a, c) {
	return c;
})(1, log.push(4));
+(function (a) {
	return a;
})(b, log.push(5));
+(function () {
	return b;
})(log.push(6));
try {
	+(function () {
		return 1n;
	})(log.push(7));
} catch (e) {
	log.push(e.name);
}
+(function* () {
	return 1;
})(log.push(8));
+(async function () {
	return 1;
})(log.push(9));
console.log(log.join());
// A spread may pass an object converting by running code.
var spreadLog = [];
+((a, b) => b)(
	...[
		1,
		{
			valueOf() {
				spreadLog.push("valueOf");
				return 2;
			}
		}
	]
);
console.log(spreadLog.join());

```
