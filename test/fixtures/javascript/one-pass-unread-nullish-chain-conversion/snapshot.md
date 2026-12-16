## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,131|75,131|73,75]// +/-[132,133] null[133,137] ?.[137,139] name[139,140] +/-[141,142] num[143,144] ;[144,145] +/-[146,147] null[147,151] ?.[151,153] name[153,154] ;[154,155] !/~[156,157] null[157,161] ?.[161,163] name[163,164] .[164,165] name[165,166] +/-[167,168] num[169,170] ;[170,171] +/-[172,173] ([173,174] void[174,178] num[179,180] )[180,181] ?.[181,183] name[183,184] *[185,186] num[187,188] ;[188,189] +/-[190,191] ([191,192] null[192,196] ?.[196,198] name[198,199] )[199,200] ?.[200,202] name[202,203] +/-[204,205] num[206,207] ;[207,208] var[209,212] name[213,216] =[217,218] [[219,220] ][220,221] ;[221,222] comment[223,272|225,272|223,225]// +/-[273,274] null[274,278] ?.[278,280] name[280,281] ([281,282] name[282,285] .[285,286] name[286,290] ([290,291] string[291,297|292,296]="call" )[297,298] )[298,299] +/-[300,301] num[302,303] ;[303,304] +/-[305,306] null[306,310] ?.[310,312] [[312,313] name[313,316] .[316,317] name[317,321] ([321,322] string[322,327|323,326]="key" )[327,328] ][328,329] +/-[330,331] num[332,333] ;[333,334] ([335,336] function[336,344] ([345,346] )[346,347] {[348,349] +/-[351,352] null[352,356] ?.[356,358] name[358,359] +/-[360,361] num[362,363] ;[363,364] }[365,366] )[366,367] ([367,368] )[368,369] ;[369,370] comment[371,443|373,443|371,373]// comment[444,468|446,468|444,446]// try[469,472] {[473,474] null[476,480] ?.[480,482] name[482,483] +/-[484,485] num[486,488]=1n ;[488,489] }[490,491] catch[492,497] ([498,499] name[499,504] )[504,505] {[506,507] name[509,512] .[512,513] name[513,517] ([517,518] name[518,523] .[523,524] name[524,528] )[528,529] ;[529,530] }[531,532] var[533,536] name[537,541] =[542,543] {[544,545] name[547,550] name[551,552] ([552,553] )[553,554] {[555,556] name[559,562] .[562,563] name[563,567] ([567,568] string[568,573|569,572]="get" )[573,574] ;[574,575] return[578,584] {[585,586] name[590,597] :[597,598] function[599,607] ([608,609] )[609,610] {[611,612] name[617,620] .[620,621] name[621,625] ([625,626] string[626,635|627,634]="valueOf" )[635,636] ;[636,637] return[642,648] num[649,650] ;[650,651] }[655,656] }[659,660] ;[660,661] }[663,664] }[665,666] ;[666,667] +/-[668,669] name[669,673] ?.[673,675] name[675,676] +/-[677,678] num[679,680] ;[680,681] name[682,689] .[689,690] name[690,693] ([693,694] name[694,697] .[697,698] name[698,702] ([702,703] )[703,704] )[704,705] ;[705,706] end=707
```

## parses: tree

```
Program[0,707] sourceType="module"
  body[0]: ExpressionStatement[132,145]
    expression: BinaryExpression[132,144] operator="-"
      left: UnaryExpression[132,140] prefix operator="+"
        argument: ChainExpression[133,140]
          expression: MemberExpression[133,140] optional
            object: Literal[133,137] raw="null"
            property: Identifier[139,140] name="a"
      right: Literal[143,144] value=1 raw="1"
  body[1]: ExpressionStatement[146,155]
    expression: UnaryExpression[146,154] prefix operator="-"
      argument: ChainExpression[147,154]
        expression: MemberExpression[147,154] optional
          object: Literal[147,151] raw="null"
          property: Identifier[153,154] name="a"
  body[2]: ExpressionStatement[156,171]
    expression: BinaryExpression[156,170] operator="-"
      left: UnaryExpression[156,166] prefix operator="~"
        argument: ChainExpression[157,166]
          expression: MemberExpression[157,166]
            object: MemberExpression[157,164] optional
              object: Literal[157,161] raw="null"
              property: Identifier[163,164] name="a"
            property: Identifier[165,166] name="b"
      right: Literal[169,170] value=1 raw="1"
  body[3]: ExpressionStatement[172,189]
    expression: BinaryExpression[172,188] operator="*"
      left: UnaryExpression[172,184] prefix operator="+"
        argument: ChainExpression[173,184]
          expression: MemberExpression[173,184] optional
            object: UnaryExpression[174,180] prefix operator="void"
              argument: Literal[179,180] value=0 raw="0"
            property: Identifier[183,184] name="a"
      right: Literal[187,188] value=2 raw="2"
  body[4]: ExpressionStatement[190,208]
    expression: BinaryExpression[190,207] operator="-"
      left: UnaryExpression[190,203] prefix operator="+"
        argument: ChainExpression[191,203]
          expression: MemberExpression[191,203] optional
            object: ChainExpression[192,199]
              expression: MemberExpression[192,199] optional
                object: Literal[192,196] raw="null"
                property: Identifier[198,199] name="a"
            property: Identifier[202,203] name="b"
      right: Literal[206,207] value=1 raw="1"
  body[5]: VariableDeclaration[209,222] kind="var"
    declarations: VariableDeclarator[213,221]
      id: Identifier[213,216] name="log"
      init: ArrayExpression[219,221]
  body[6]: ExpressionStatement[273,304]
    expression: BinaryExpression[273,303] operator="-"
      left: UnaryExpression[273,299] prefix operator="+"
        argument: ChainExpression[274,299]
          expression: CallExpression[274,299]
            callee: MemberExpression[274,281] optional
              object: Literal[274,278] raw="null"
              property: Identifier[280,281] name="a"
            arguments: CallExpression[282,298]
              callee: MemberExpression[282,290]
                object: Identifier[282,285] name="log"
                property: Identifier[286,290] name="push"
              arguments: Literal[291,297] value="call" raw="\"call\""
      right: Literal[302,303] value=1 raw="1"
  body[7]: ExpressionStatement[305,334]
    expression: BinaryExpression[305,333] operator="-"
      left: UnaryExpression[305,329] prefix operator="+"
        argument: ChainExpression[306,329]
          expression: MemberExpression[306,329] computed optional
            object: Literal[306,310] raw="null"
            property: CallExpression[313,328]
              callee: MemberExpression[313,321]
                object: Identifier[313,316] name="log"
                property: Identifier[317,321] name="push"
              arguments: Literal[322,327] value="key" raw="\"key\""
      right: Literal[332,333] value=1 raw="1"
  body[8]: ExpressionStatement[335,370]
    expression: CallExpression[335,369]
      callee: FunctionExpression[336,366]
        body: BlockStatement[348,366]
          body: ExpressionStatement[351,364]
            expression: BinaryExpression[351,363] operator="-"
              left: UnaryExpression[351,359] prefix operator="+"
                argument: ChainExpression[352,359]
                  expression: MemberExpression[352,359] optional
                    object: Literal[352,356] raw="null"
                    property: Identifier[358,359] name="a"
              right: Literal[362,363] value=1 raw="1"
  body[9]: TryStatement[469,532]
    block: BlockStatement[473,491]
      body: ExpressionStatement[476,489]
        expression: BinaryExpression[476,488] operator="-"
          left: ChainExpression[476,483]
            expression: MemberExpression[476,483] optional
              object: Literal[476,480] raw="null"
              property: Identifier[482,483] name="a"
          right: Literal[486,488] value=1n raw="1n"
    handler: CatchClause[492,532]
      param: Identifier[499,504] name="error"
      body: BlockStatement[506,532]
        body: ExpressionStatement[509,530]
          expression: CallExpression[509,529]
            callee: MemberExpression[509,517]
              object: Identifier[509,512] name="log"
              property: Identifier[513,517] name="push"
            arguments: MemberExpression[518,528]
              object: Identifier[518,523] name="error"
              property: Identifier[524,528] name="name"
  body[10]: VariableDeclaration[533,667] kind="var"
    declarations: VariableDeclarator[537,666]
      id: Identifier[537,541] name="held"
      init: ObjectExpression[544,666]
        properties: Property[547,664] kind="get"
          key: Identifier[551,552] name="a"
          value: FunctionExpression[552,664]
            body: BlockStatement[555,664]
              body[0]: ExpressionStatement[559,575]
                expression: CallExpression[559,574]
                  callee: MemberExpression[559,567]
                    object: Identifier[559,562] name="log"
                    property: Identifier[563,567] name="push"
                  arguments: Literal[568,573] value="get" raw="\"get\""
              body[1]: ReturnStatement[578,661]
                argument: ObjectExpression[585,660]
                  properties: Property[590,656] kind="init"
                    key: Identifier[590,597] name="valueOf"
                    value: FunctionExpression[599,656]
                      body: BlockStatement[611,656]
                        body[0]: ExpressionStatement[617,637]
                          expression: CallExpression[617,636]
                            callee: MemberExpression[617,625]
                              object: Identifier[617,620] name="log"
                              property: Identifier[621,625] name="push"
                            arguments: Literal[626,635] value="valueOf" raw="\"valueOf\""
                        body[1]: ReturnStatement[642,651]
                          argument: Literal[649,650] value=1 raw="1"
  body[11]: ExpressionStatement[668,681]
    expression: BinaryExpression[668,680] operator="-"
      left: UnaryExpression[668,676] prefix operator="+"
        argument: ChainExpression[669,676]
          expression: MemberExpression[669,676] optional
            object: Identifier[669,673] name="held"
            property: Identifier[675,676] name="a"
      right: Literal[679,680] value=1 raw="1"
  body[12]: ExpressionStatement[682,706]
    expression: CallExpression[682,705]
      callee: MemberExpression[682,693]
        object: Identifier[682,689] name="console"
        property: Identifier[690,693] name="log"
      arguments: CallExpression[694,704]
        callee: MemberExpression[694,702]
          object: Identifier[694,697] name="log"
          property: Identifier[698,702] name="join"
```

## prints {"mode":"beautify"}: code

```
+null?.a - 1;
-null?.a;
~null?.a.b - 1;
+(void 0)?.a * 2;
+(null?.a)?.b - 1;
var log = [];
+null?.a(log.push("call")) - 1;
+null?.[log.push("key")] - 1;
(
  function() {
    +null?.a - 1;
  }
)();
try {
  null?.a - 1n;
} catch (error) {
  log.push(error.name);
}
var held =
  {
    get a() {
      log.push("get");
      return {
        valueOf: function() {
          log.push("valueOf");
          return 1;
        }
      };
    }
  };
+held?.a - 1;
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
+null?.a-1;-null?.a;~null?.a.b-1;+(void 0)?.a*2;+(null?.a)?.b-1;var log=[];+null?.a(log.push("call"))-1;+null?.[log.push("key")]-1;(function(){+null?.a-1})();try{null?.a-1n}catch(error){log.push(error.name)}var held={get a(){log.push("get");return{valueOf:function(){log.push("valueOf");return 1}}}};+held?.a-1;console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true,"pure_conversions":false},"mangle":false}: code

```
var log=[];try{void 0-1n}catch(error){log.push(error.name)}+{get a(){log.push("get");return{valueOf:function(){return log.push("valueOf"),1}}}}.a,console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];try{void 0-1n}catch(error){log.push(error.name)}var held={get a(){log.push("get");return{valueOf:function(){return log.push("valueOf"),1}}}};held?.a-1,console.log(log.join());
```

## prints {"mode":"copy"}: code

```
// A chain cut short at its nullish start is `undefined`, which converts
// running nothing: an unread conversion of it goes whole.
+null?.a - 1;
-null?.a;
~null?.a.b - 1;
+(void 0)?.a * 2;
+(null?.a)?.b - 1;
var log = [];
// Nor do the calls and keys past that start run.
+null?.a(log.push("call")) - 1;
+null?.[log.push("key")] - 1;
(function () {
	+null?.a - 1;
})();
// Kept: a bigint mix throws, and a start that may be an object runs its
// getter and `valueOf`.
try {
	null?.a - 1n;
} catch (error) {
	log.push(error.name);
}
var held = {
	get a() {
		log.push("get");
		return {
			valueOf: function () {
				log.push("valueOf");
				return 1;
			}
		};
	}
};
+held?.a - 1;
console.log(log.join());

```
