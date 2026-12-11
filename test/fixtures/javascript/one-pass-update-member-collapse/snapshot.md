## tokenizes: tokens

```
comment[0,76|2,76|0,2]// var[77,80] name[81,84] =[85,86] {[87,88] name[89,90] :[90,91] {[92,93] name[94,95] :[95,96] num[97,98] }[99,100] }[101,102] ;[102,103] ([104,105] function[105,113] ([114,115] name[115,116] )[116,117] {[118,119] name[121,122] .[122,123] name[123,124] ++/--[124,126] ;[126,127] }[128,129] )[129,130] ([130,131] name[131,134] .[134,135] name[135,136] )[136,137] ;[137,138] name[139,146] .[146,147] name[147,150] ([150,151] name[151,154] .[154,155] name[155,156] .[156,157] name[157,158] )[158,159] ;[159,160] var[161,164] name[165,168] =[169,170] [[171,172] ][172,173] ;[173,174] var[175,178] name[179,183] =[184,185] {[186,187] name[189,192] name[193,194] ([194,195] )[195,196] {[197,198] name[201,204] .[204,205] name[205,209] ([209,210] string[210,215|211,214]="get" )[215,216] ;[216,217] return[220,226] this[227,231] .[231,232] name[232,237] ;[237,238] }[240,241] ,[241,242] name[244,249] :[249,250] {[251,252] name[253,254] :[254,255] num[256,257] }[258,259] }[260,261] ;[261,262] ([263,264] function[264,272] ([273,274] name[274,275] )[275,276] {[277,278] ++/--[280,282] name[282,283] .[283,284] name[284,285] ;[285,286] }[287,288] )[288,289] ([289,290] name[290,294] .[294,295] name[295,296] )[296,297] ;[297,298] name[299,306] .[306,307] name[307,310] ([310,311] name[311,314] .[314,315] name[315,319] ([319,320] )[320,321] ,[321,322] name[323,327] .[327,328] name[328,333] .[333,334] name[334,335] )[335,336] ;[336,337] function[338,346] name[347,352] ([352,353] )[353,354] {[355,356] name[358,361] .[361,362] name[362,363] =[364,365] {[366,367] name[368,369] :[369,370] num[371,373] }[374,375] ;[375,376] return[378,384] string[385,388|386,387]="a" ;[388,389] }[390,391] ([392,393] function[393,401] ([402,403] name[403,404] )[404,405] {[406,407] name[409,410] [[410,411] name[411,416] ([416,417] )[417,418] ][418,419] ++/--[419,421] ;[421,422] }[423,424] )[424,425] ([425,426] name[426,429] .[429,430] name[430,431] )[431,432] ;[432,433] name[434,441] .[441,442] name[442,445] ([445,446] name[446,449] .[449,450] name[450,451] .[451,452] name[452,453] )[453,454] ;[454,455] function[456,464] name[465,473] ([473,474] )[474,475] {[476,477] var[479,482] name[483,484] =[485,486] name[487,490] .[490,491] name[491,492] ;[492,493] name[495,496] .[496,497] name[497,498] ++/--[498,500] ;[500,501] name[503,510] .[510,511] name[511,514] ([514,515] name[515,516] .[516,517] name[517,518] )[518,519] ;[519,520] }[521,522] name[523,531] ([531,532] )[532,533] ;[533,534] for[535,538] ([539,540] var[540,543] name[544,545] =[546,547] num[548,549] ;[549,550] name[551,552] </>/<=/>=[553,554] num[555,556] ;[556,557] name[558,559] ++/--[559,561] )[561,562] ([564,565] function[565,573] ([574,575] name[575,576] )[576,577] {[578,579] name[582,583] .[583,584] name[584,585] ++/--[585,587] ;[587,588] }[590,591] )[591,592] ([592,593] name[593,596] .[596,597] name[597,598] )[598,599] ;[599,600] name[601,608] .[608,609] name[609,612] ([612,613] name[613,616] .[616,617] name[617,618] .[618,619] name[619,620] )[620,621] ;[621,622] ([623,624] function[624,632] ([633,634] name[634,635] )[635,636] {[637,638] name[640,649] [[649,650] num[650,651] ][651,652] =[653,654] {[655,656] name[657,658] :[658,659] num[660,661] }[662,663] ;[663,664] name[666,667] .[667,668] name[668,669] ++/--[669,671] ;[671,672] name[674,681] .[681,682] name[682,685] ([685,686] name[686,687] .[687,688] name[688,689] )[689,690] ;[690,691] }[692,693] )[693,694] ([694,695] name[695,698] .[698,699] name[699,700] )[700,701] ;[701,702] name[703,710] .[710,711] name[711,714] ([714,715] name[715,718] .[718,719] name[719,720] .[720,721] name[721,722] )[722,723] ;[723,724] end=725
```

## parses: tree

```
Program[0,725] sourceType="module"
  body[0]: VariableDeclaration[77,103] kind="var"
    declarations: VariableDeclarator[81,102]
      id: Identifier[81,84] name="obj"
      init: ObjectExpression[87,102]
        properties: Property[89,100] kind="init"
          key: Identifier[89,90] name="o"
          value: ObjectExpression[92,100]
            properties: Property[94,98] kind="init"
              key: Identifier[94,95] name="a"
              value: Literal[97,98] value=1 raw="1"
  body[1]: ExpressionStatement[104,138]
    expression: CallExpression[104,137]
      callee: FunctionExpression[105,129]
        params: Identifier[115,116] name="o"
        body: BlockStatement[118,129]
          body: ExpressionStatement[121,127]
            expression: UpdateExpression[121,126] operator="++"
              argument: MemberExpression[121,124]
                object: Identifier[121,122] name="o"
                property: Identifier[123,124] name="a"
      arguments: MemberExpression[131,136]
        object: Identifier[131,134] name="obj"
        property: Identifier[135,136] name="o"
  body[2]: ExpressionStatement[139,160]
    expression: CallExpression[139,159]
      callee: MemberExpression[139,150]
        object: Identifier[139,146] name="console"
        property: Identifier[147,150] name="log"
      arguments: MemberExpression[151,158]
        object: MemberExpression[151,156]
          object: Identifier[151,154] name="obj"
          property: Identifier[155,156] name="o"
        property: Identifier[157,158] name="a"
  body[3]: VariableDeclaration[161,174] kind="var"
    declarations: VariableDeclarator[165,173]
      id: Identifier[165,168] name="log"
      init: ArrayExpression[171,173]
  body[4]: VariableDeclaration[175,262] kind="var"
    declarations: VariableDeclarator[179,261]
      id: Identifier[179,183] name="held"
      init: ObjectExpression[186,261]
        properties[0]: Property[189,241] kind="get"
          key: Identifier[193,194] name="o"
          value: FunctionExpression[194,241]
            body: BlockStatement[197,241]
              body[0]: ExpressionStatement[201,217]
                expression: CallExpression[201,216]
                  callee: MemberExpression[201,209]
                    object: Identifier[201,204] name="log"
                    property: Identifier[205,209] name="push"
                  arguments: Literal[210,215] value="get" raw="\"get\""
              body[1]: ReturnStatement[220,238]
                argument: MemberExpression[227,237]
                  object: ThisExpression[227,231]
                  property: Identifier[232,237] name="inner"
        properties[1]: Property[244,259] kind="init"
          key: Identifier[244,249] name="inner"
          value: ObjectExpression[251,259]
            properties: Property[253,257] kind="init"
              key: Identifier[253,254] name="a"
              value: Literal[256,257] value=1 raw="1"
  body[5]: ExpressionStatement[263,298]
    expression: CallExpression[263,297]
      callee: FunctionExpression[264,288]
        params: Identifier[274,275] name="o"
        body: BlockStatement[277,288]
          body: ExpressionStatement[280,286]
            expression: UpdateExpression[280,285] prefix operator="--"
              argument: MemberExpression[282,285]
                object: Identifier[282,283] name="o"
                property: Identifier[284,285] name="a"
      arguments: MemberExpression[290,296]
        object: Identifier[290,294] name="held"
        property: Identifier[295,296] name="o"
  body[6]: ExpressionStatement[299,337]
    expression: CallExpression[299,336]
      callee: MemberExpression[299,310]
        object: Identifier[299,306] name="console"
        property: Identifier[307,310] name="log"
      arguments[0]: CallExpression[311,321]
        callee: MemberExpression[311,319]
          object: Identifier[311,314] name="log"
          property: Identifier[315,319] name="join"
      arguments[1]: MemberExpression[323,335]
        object: MemberExpression[323,333]
          object: Identifier[323,327] name="held"
          property: Identifier[328,333] name="inner"
        property: Identifier[334,335] name="a"
  body[7]: FunctionDeclaration[338,391]
    id: Identifier[347,352] name="reset"
    body: BlockStatement[355,391]
      body[0]: ExpressionStatement[358,376]
        expression: AssignmentExpression[358,375] operator="="
          left: MemberExpression[358,363]
            object: Identifier[358,361] name="obj"
            property: Identifier[362,363] name="o"
          right: ObjectExpression[366,375]
            properties: Property[368,373] kind="init"
              key: Identifier[368,369] name="a"
              value: Literal[371,373] value=10 raw="10"
      body[1]: ReturnStatement[378,389]
        argument: Literal[385,388] value="a" raw="\"a\""
  body[8]: ExpressionStatement[392,433]
    expression: CallExpression[392,432]
      callee: FunctionExpression[393,424]
        params: Identifier[403,404] name="o"
        body: BlockStatement[406,424]
          body: ExpressionStatement[409,422]
            expression: UpdateExpression[409,421] operator="++"
              argument: MemberExpression[409,419] computed
                object: Identifier[409,410] name="o"
                property: CallExpression[411,418]
                  callee: Identifier[411,416] name="reset"
      arguments: MemberExpression[426,431]
        object: Identifier[426,429] name="obj"
        property: Identifier[430,431] name="o"
  body[9]: ExpressionStatement[434,455]
    expression: CallExpression[434,454]
      callee: MemberExpression[434,445]
        object: Identifier[434,441] name="console"
        property: Identifier[442,445] name="log"
      arguments: MemberExpression[446,453]
        object: MemberExpression[446,451]
          object: Identifier[446,449] name="obj"
          property: Identifier[450,451] name="o"
        property: Identifier[452,453] name="a"
  body[10]: FunctionDeclaration[456,522]
    id: Identifier[465,473] name="declared"
    body: BlockStatement[476,522]
      body[0]: VariableDeclaration[479,493] kind="var"
        declarations: VariableDeclarator[483,492]
          id: Identifier[483,484] name="b"
          init: MemberExpression[487,492]
            object: Identifier[487,490] name="obj"
            property: Identifier[491,492] name="o"
      body[1]: ExpressionStatement[495,501]
        expression: UpdateExpression[495,500] operator="++"
          argument: MemberExpression[495,498]
            object: Identifier[495,496] name="b"
            property: Identifier[497,498] name="a"
      body[2]: ExpressionStatement[503,520]
        expression: CallExpression[503,519]
          callee: MemberExpression[503,514]
            object: Identifier[503,510] name="console"
            property: Identifier[511,514] name="log"
          arguments: MemberExpression[515,518]
            object: Identifier[515,516] name="b"
            property: Identifier[517,518] name="a"
  body[11]: ExpressionStatement[523,534]
    expression: CallExpression[523,533]
      callee: Identifier[523,531] name="declared"
  body[12]: ForStatement[535,600]
    init: VariableDeclaration[540,549] kind="var"
      declarations: VariableDeclarator[544,549]
        id: Identifier[544,545] name="i"
        init: Literal[548,549] value=0 raw="0"
    test: BinaryExpression[551,556] operator="<"
      left: Identifier[551,552] name="i"
      right: Literal[555,556] value=2 raw="2"
    update: UpdateExpression[558,561] operator="++"
      argument: Identifier[558,559] name="i"
    body: ExpressionStatement[564,600]
      expression: CallExpression[564,599]
        callee: FunctionExpression[565,591]
          params: Identifier[575,576] name="o"
          body: BlockStatement[578,591]
            body: ExpressionStatement[582,588]
              expression: UpdateExpression[582,587] operator="++"
                argument: MemberExpression[582,585]
                  object: Identifier[582,583] name="o"
                  property: Identifier[584,585] name="a"
        arguments: MemberExpression[593,598]
          object: Identifier[593,596] name="obj"
          property: Identifier[597,598] name="o"
  body[13]: ExpressionStatement[601,622]
    expression: CallExpression[601,621]
      callee: MemberExpression[601,612]
        object: Identifier[601,608] name="console"
        property: Identifier[609,612] name="log"
      arguments: MemberExpression[613,620]
        object: MemberExpression[613,618]
          object: Identifier[613,616] name="obj"
          property: Identifier[617,618] name="o"
        property: Identifier[619,620] name="a"
  body[14]: ExpressionStatement[623,702]
    expression: CallExpression[623,701]
      callee: FunctionExpression[624,693]
        params: Identifier[634,635] name="o"
        body: BlockStatement[637,693]
          body[0]: ExpressionStatement[640,664]
            expression: AssignmentExpression[640,663] operator="="
              left: MemberExpression[640,652] computed
                object: Identifier[640,649] name="arguments"
                property: Literal[650,651] value=0 raw="0"
              right: ObjectExpression[655,663]
                properties: Property[657,661] kind="init"
                  key: Identifier[657,658] name="a"
                  value: Literal[660,661] value=5 raw="5"
          body[1]: ExpressionStatement[666,672]
            expression: UpdateExpression[666,671] operator="++"
              argument: MemberExpression[666,669]
                object: Identifier[666,667] name="o"
                property: Identifier[668,669] name="a"
          body[2]: ExpressionStatement[674,691]
            expression: CallExpression[674,690]
              callee: MemberExpression[674,685]
                object: Identifier[674,681] name="console"
                property: Identifier[682,685] name="log"
              arguments: MemberExpression[686,689]
                object: Identifier[686,687] name="o"
                property: Identifier[688,689] name="a"
      arguments: MemberExpression[695,700]
        object: Identifier[695,698] name="obj"
        property: Identifier[699,700] name="o"
  body[15]: ExpressionStatement[703,724]
    expression: CallExpression[703,723]
      callee: MemberExpression[703,714]
        object: Identifier[703,710] name="console"
        property: Identifier[711,714] name="log"
      arguments: MemberExpression[715,722]
        object: MemberExpression[715,720]
          object: Identifier[715,718] name="obj"
          property: Identifier[719,720] name="o"
        property: Identifier[721,722] name="a"
```

## prints {"mode":"beautify"}: code

```
var obj = { o: { a: 1 } };
(
  function(o) {
    o.a++;
  }
)(obj.o);
console.log(obj.o.a);
var log = [];
var held =
  {
    get o() {
      log.push("get");
      return this.inner;
    },
    inner: { a: 1 }
  };
(
  function(o) {
    --o.a;
  }
)(held.o);
console.log(log.join(), held.inner.a);
function reset() {
  obj.o = { a: 10 };
  return "a";
}
(
  function(o) {
    o[reset()]++;
  }
)(obj.o);
console.log(obj.o.a);
function declared() {
  var b = obj.o;
  b.a++;
  console.log(b.a);
}
declared();
for (var i = 0; i < 2; i++) (
  function(o) {
    o.a++;
  }
)(obj.o);
console.log(obj.o.a);
(
  function(o) {
    arguments[0] = { a: 5 };
    o.a++;
    console.log(o.a);
  }
)(obj.o);
console.log(obj.o.a);
```

## prints {"mode":"minify"}: code

```
var obj={o:{a:1}};(function(o){o.a++})(obj.o);console.log(obj.o.a);var log=[];var held={get o(){log.push("get");return this.inner},inner:{a:1}};(function(o){--o.a})(held.o);console.log(log.join(),held.inner.a);function reset(){obj.o={a:10};return"a"}(function(o){o[reset()]++})(obj.o);console.log(obj.o.a);function declared(){var b=obj.o;b.a++;console.log(b.a)}declared();for(var i=0;i<2;i++)(function(o){o.a++})(obj.o);console.log(obj.o.a);(function(o){arguments[0]={a:5};o.a++;console.log(o.a)})(obj.o);console.log(obj.o.a);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var obj={o:{a:1}};obj.o.a++,console.log(obj.o.a);var log=[],held={get o(){return log.push("get"),this.inner},inner:{a:1}};--held.o.a,console.log(log.join(),held.inner.a),obj.o[obj.o={a:10},"a"]++,console.log(obj.o.a);var b=obj.o;b.a++,console.log(b.a);for(var i=0;i<2;i++)obj.o.a++;console.log(obj.o.a),function(o){arguments[0]={a:5},o.a++,console.log(o.a)}(obj.o),console.log(obj.o.a);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var obj={o:{a:1}};obj.o.a++,console.log(obj.o.a);var log=[],held={get o(){return log.push("get"),this.inner},inner:{a:1}};--held.o.a,console.log(log.join(),held.inner.a);function reset(){obj.o={a:10};return"a"}obj.o[reset()]++,console.log(obj.o.a);function declared(){var b=obj.o;b.a++,console.log(b.a)}declared();for(var i=0;i<2;i++)obj.o.a++;console.log(obj.o.a),function(o){arguments[0]={a:5},o.a++,console.log(o.a)}(obj.o),console.log(obj.o.a);
```

## prints {"mode":"copy"}: code

```
// An update of a member of a parameter read first takes the argument there.
var obj = { o: { a: 1 } };
(function (o) {
	o.a++;
})(obj.o);
console.log(obj.o.a);
var log = [];
var held = {
	get o() {
		log.push("get");
		return this.inner;
	},
	inner: { a: 1 }
};
(function (o) {
	--o.a;
})(held.o);
console.log(log.join(), held.inner.a);
function reset() {
	obj.o = { a: 10 };
	return "a";
}
(function (o) {
	o[reset()]++;
})(obj.o);
console.log(obj.o.a);
function declared() {
	var b = obj.o;
	b.a++;
	console.log(b.a);
}
declared();
for (var i = 0; i < 2; i++)
	(function (o) {
		o.a++;
	})(obj.o);
console.log(obj.o.a);
(function (o) {
	arguments[0] = { a: 5 };
	o.a++;
	console.log(o.a);
})(obj.o);
console.log(obj.o.a);

```
