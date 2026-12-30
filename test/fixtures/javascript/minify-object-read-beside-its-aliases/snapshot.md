## tokenizes: tokens

```
comment[0,77|2,77|0,2]// const[78,83] name[84,88] =[89,90] ([91,92] name[92,98] ,[98,99] name[100,105] )[105,106] =>[107,109] {[110,111] name[113,119] .[119,120] name[120,125] =[126,127] name[128,133] ;[133,134] }[135,136] ;[136,137] ([138,139] function[139,147] ([148,149] )[149,150] {[151,152] const[154,159] name[160,166] =[167,168] {[169,170] }[170,171] ;[171,172] name[174,178] ([178,179] name[179,185] ,[185,186] num[187,188] )[188,189] ;[189,190] const[192,197] name[198,203] =[204,205] name[206,212] ;[212,213] name[215,222] .[222,223] name[223,226] ([226,227] name[227,232] .[232,233] name[233,238] )[238,239] ;[239,240] }[241,242] )[242,243] ([243,244] )[244,245] ;[245,246] ([247,248] function[248,256] ([257,258] )[258,259] {[260,261] var[263,266] name[267,274] =[275,276] {[277,278] }[278,279] ;[279,280] name[282,286] ([286,287] name[287,294] ,[294,295] num[296,297] )[297,298] ;[298,299] name[301,305] ([305,306] name[306,313] ,[313,314] num[315,316] )[316,317] ;[317,318] const[320,325] name[326,331] =[332,333] name[334,341] ;[341,342] ([344,345] ([345,346] )[346,347] =>[348,350] {[351,352] const[355,360] name[361,366] =[367,368] name[369,374] ;[374,375] name[378,385] .[385,386] name[386,389] ([389,390] name[390,395] .[395,396] name[396,401] )[401,402] ;[402,403] }[405,406] )[406,407] ([407,408] )[408,409] ;[409,410] }[411,412] )[412,413] ([413,414] )[414,415] ;[415,416] ([417,418] function[418,426] ([427,428] )[428,429] {[430,431] const[433,438] name[439,444] =[445,446] [[447,448] ][448,449] ;[449,450] name[452,456] ([456,457] name[457,462] ,[462,463] num[464,465] )[465,466] ;[466,467] name[469,473] ([473,474] name[474,479] ,[479,480] num[481,482] )[482,483] ;[483,484] const[486,491] name[492,497] =[498,499] name[500,505] ;[505,506] const[508,513] name[514,520] =[521,522] name[523,528] ;[528,529] name[531,538] .[538,539] name[539,542] ([542,543] name[543,549] .[549,550] name[550,555] ,[555,556] name[557,562] .[562,563] name[563,569] )[569,570] ;[570,571] }[572,573] )[573,574] ([574,575] )[575,576] ;[576,577] comment[578,631|580,631|578,580]// ([632,633] function[633,641] ([642,643] )[643,644] {[645,646] const[648,653] name[654,658] =[659,660] {[661,662] name[663,668] :[668,669] num[670,671] }[672,673] ;[673,674] const[676,681] name[682,687] =[688,689] name[690,694] ;[694,695] name[697,704] .[704,705] name[705,708] ([708,709] name[709,714] )[714,715] ;[715,716] }[717,718] )[718,719] ([719,720] )[720,721] ;[721,722] end=723
```

## parses: tree

```
Program[0,723] sourceType="module"
  body[0]: VariableDeclaration[78,137] kind="const"
    declarations: VariableDeclarator[84,136]
      id: Identifier[84,88] name="mark"
      init: ArrowFunctionExpression[91,136]
        params[0]: Identifier[92,98] name="object"
        params[1]: Identifier[100,105] name="value"
        body: BlockStatement[110,136]
          body: ExpressionStatement[113,134]
            expression: AssignmentExpression[113,133] operator="="
              left: MemberExpression[113,125]
                object: Identifier[113,119] name="object"
                property: Identifier[120,125] name="value"
              right: Identifier[128,133] name="value"
  body[1]: ExpressionStatement[138,246]
    expression: CallExpression[138,245]
      callee: FunctionExpression[139,242]
        body: BlockStatement[151,242]
          body[0]: VariableDeclaration[154,172] kind="const"
            declarations: VariableDeclarator[160,171]
              id: Identifier[160,166] name="single"
              init: ObjectExpression[169,171]
          body[1]: ExpressionStatement[174,190]
            expression: CallExpression[174,189]
              callee: Identifier[174,178] name="mark"
              arguments[0]: Identifier[179,185] name="single"
              arguments[1]: Literal[187,188] value=1 raw="1"
          body[2]: VariableDeclaration[192,213] kind="const"
            declarations: VariableDeclarator[198,212]
              id: Identifier[198,203] name="alias"
              init: Identifier[206,212] name="single"
          body[3]: ExpressionStatement[215,240]
            expression: CallExpression[215,239]
              callee: MemberExpression[215,226]
                object: Identifier[215,222] name="console"
                property: Identifier[223,226] name="log"
              arguments: MemberExpression[227,238]
                object: Identifier[227,232] name="alias"
                property: Identifier[233,238] name="value"
  body[2]: ExpressionStatement[247,416]
    expression: CallExpression[247,415]
      callee: FunctionExpression[248,412]
        body: BlockStatement[260,412]
          body[0]: VariableDeclaration[263,280] kind="var"
            declarations: VariableDeclarator[267,279]
              id: Identifier[267,274] name="chained"
              init: ObjectExpression[277,279]
          body[1]: ExpressionStatement[282,299]
            expression: CallExpression[282,298]
              callee: Identifier[282,286] name="mark"
              arguments[0]: Identifier[287,294] name="chained"
              arguments[1]: Literal[296,297] value=1 raw="1"
          body[2]: ExpressionStatement[301,318]
            expression: CallExpression[301,317]
              callee: Identifier[301,305] name="mark"
              arguments[0]: Identifier[306,313] name="chained"
              arguments[1]: Literal[315,316] value=2 raw="2"
          body[3]: VariableDeclaration[320,342] kind="const"
            declarations: VariableDeclarator[326,341]
              id: Identifier[326,331] name="alias"
              init: Identifier[334,341] name="chained"
          body[4]: ExpressionStatement[344,410]
            expression: CallExpression[344,409]
              callee: ArrowFunctionExpression[345,406]
                body: BlockStatement[351,406]
                  body[0]: VariableDeclaration[355,375] kind="const"
                    declarations: VariableDeclarator[361,374]
                      id: Identifier[361,366] name="inner"
                      init: Identifier[369,374] name="alias"
                  body[1]: ExpressionStatement[378,403]
                    expression: CallExpression[378,402]
                      callee: MemberExpression[378,389]
                        object: Identifier[378,385] name="console"
                        property: Identifier[386,389] name="log"
                      arguments: MemberExpression[390,401]
                        object: Identifier[390,395] name="inner"
                        property: Identifier[396,401] name="value"
  body[3]: ExpressionStatement[417,577]
    expression: CallExpression[417,576]
      callee: FunctionExpression[418,573]
        body: BlockStatement[430,573]
          body[0]: VariableDeclaration[433,450] kind="const"
            declarations: VariableDeclarator[439,449]
              id: Identifier[439,444] name="twice"
              init: ArrayExpression[447,449]
          body[1]: ExpressionStatement[452,467]
            expression: CallExpression[452,466]
              callee: Identifier[452,456] name="mark"
              arguments[0]: Identifier[457,462] name="twice"
              arguments[1]: Literal[464,465] value=3 raw="3"
          body[2]: ExpressionStatement[469,484]
            expression: CallExpression[469,483]
              callee: Identifier[469,473] name="mark"
              arguments[0]: Identifier[474,479] name="twice"
              arguments[1]: Literal[481,482] value=4 raw="4"
          body[3]: VariableDeclaration[486,506] kind="const"
            declarations: VariableDeclarator[492,505]
              id: Identifier[492,497] name="first"
              init: Identifier[500,505] name="twice"
          body[4]: VariableDeclaration[508,529] kind="const"
            declarations: VariableDeclarator[514,528]
              id: Identifier[514,520] name="second"
              init: Identifier[523,528] name="twice"
          body[5]: ExpressionStatement[531,571]
            expression: CallExpression[531,570]
              callee: MemberExpression[531,542]
                object: Identifier[531,538] name="console"
                property: Identifier[539,542] name="log"
              arguments[0]: MemberExpression[543,555]
                object: Identifier[543,549] name="second"
                property: Identifier[550,555] name="value"
              arguments[1]: MemberExpression[557,569]
                object: Identifier[557,562] name="twice"
                property: Identifier[563,569] name="length"
  body[4]: ExpressionStatement[632,722]
    expression: CallExpression[632,721]
      callee: FunctionExpression[633,718]
        body: BlockStatement[645,718]
          body[0]: VariableDeclaration[648,674] kind="const"
            declarations: VariableDeclarator[654,673]
              id: Identifier[654,658] name="once"
              init: ObjectExpression[661,673]
                properties: Property[663,671] kind="init"
                  key: Identifier[663,668] name="value"
                  value: Literal[670,671] value=5 raw="5"
          body[1]: VariableDeclaration[676,695] kind="const"
            declarations: VariableDeclarator[682,694]
              id: Identifier[682,687] name="alias"
              init: Identifier[690,694] name="once"
          body[2]: ExpressionStatement[697,716]
            expression: CallExpression[697,715]
              callee: MemberExpression[697,708]
                object: Identifier[697,704] name="console"
                property: Identifier[705,708] name="log"
              arguments: Identifier[709,714] name="alias"
```

## prints {"mode":"beautify"}: code

```
const mark = (object, value) => {
  object.value = value;
};
(
  function () {
    const single = {};
    mark(single, 1);
    const alias = single;
    console.log(alias.value);
  }
)();
(
  function () {
    var chained = {};
    mark(chained, 1);
    mark(chained, 2);
    const alias = chained;
    (
      () => {
        const inner = alias;
        console.log(inner.value);
      }
    )();
  }
)();
(
  function () {
    const twice = [];
    mark(twice, 3);
    mark(twice, 4);
    const first = twice;
    const second = twice;
    console.log(second.value, twice.length);
  }
)();
(
  function () {
    const once = { value: 5 };
    const alias = once;
    console.log(alias);
  }
)();
```

## prints {"mode":"minify"}: code

```
const mark=(object,value)=>{object.value=value};(function(){const single={};mark(single,1);const alias=single;console.log(alias.value)})();(function(){var chained={};mark(chained,1);mark(chained,2);const alias=chained;(()=>{const inner=alias;console.log(inner.value)})()})();(function(){const twice=[];mark(twice,3);mark(twice,4);const first=twice;const second=twice;console.log(second.value,twice.length)})();(function(){const once={value:5};const alias=once;console.log(alias)})();
```

## prints {"mode":"minify","mangle":true}: code

```
const mark=(n,c)=>{n.value=c};{let n={};mark(n,1),console.log(n.value)}!function(){var n={};mark(n,1),mark(n,2),console.log(n.value)}();{let n=[];mark(n,3),mark(n,4),console.log(n.value,n.length)}console.log({value:5});
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true}: code

```
let n=(n,c)=>{n.value=c};{let c={};n(c,1),console.log(c.value)}var c={};n(c,1),n(c,2),console.log(c.value);{let c=[];n(c,3),n(c,4),console.log(c.value,c.length)}console.log({value:5});
```

## prints {"mode":"copy"}: code

```
// Each object is read beside an alias of it that goes, so it keeps its name.
const mark = (object, value) => {
	object.value = value;
};
(function () {
	const single = {};
	mark(single, 1);
	const alias = single;
	console.log(alias.value);
})();
(function () {
	var chained = {};
	mark(chained, 1);
	mark(chained, 2);
	const alias = chained;
	(() => {
		const inner = alias;
		console.log(inner.value);
	})();
})();
(function () {
	const twice = [];
	mark(twice, 3);
	mark(twice, 4);
	const first = twice;
	const second = twice;
	console.log(second.value, twice.length);
})();
// Read once but for its alias, it still moves there.
(function () {
	const once = { value: 5 };
	const alias = once;
	console.log(alias);
})();

```
