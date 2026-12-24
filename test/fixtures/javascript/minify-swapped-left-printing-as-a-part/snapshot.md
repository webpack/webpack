## tokenizes: tokens

```
comment[0,86|2,86|0,2]// var[87,90] name[91,94] =[95,96] [[97,98] ][98,99] ;[99,100] function[101,109] name[110,114] ([114,115] name[115,120] )[120,121] {[122,123] name[125,128] .[128,129] name[129,133] ([133,134] string[134,140|135,139]="make" +/-[141,142] name[143,149] ([149,150] name[150,155] )[155,156] )[156,157] ;[157,158] return[160,166] name[167,172] ?[173,174] num[175,176] :[177,178] string[179,185|180,184]="made" ;[185,186] }[187,188] function[189,197] name[198,201] ([201,202] name[202,207] )[207,208] {[209,210] name[212,215] .[215,216] name[216,220] ([220,221] string[221,226|222,225]="hit" +/-[227,228] name[229,235] ([235,236] name[236,241] )[241,242] )[242,243] ;[243,244] return[246,252] name[253,258] ;[258,259] }[260,261] function[262,270] name[271,278] ([278,279] name[279,284] )[284,285] {[286,287] var[289,292] name[293,296] =[297,298] num[299,300] ;[300,301] name[303,308] =[309,310] name[311,315] ([315,316] name[316,321] )[321,322] ??[323,325] name[326,329] ;[329,330] !/~[332,333] name[333,338] ||[339,341] name[342,347] ==/!=/===/!==[348,351] num[352,353] ||[354,356] ([357,358] name[358,361] ==/!=/===/!==[362,365] num[366,367] &&[368,370] name[371,374] ([374,375] name[375,380] )[380,381] )[381,382] ;[382,383] }[384,385] function[386,394] name[395,400] ([400,401] name[401,406] )[406,407] {[408,409] var[411,414] name[415,418] =[419,420] num[421,422] ;[422,423] name[425,430] =[431,432] name[433,437] ([437,438] name[438,443] )[443,444] ||[445,447] name[448,451] ;[451,452] !/~[454,455] name[455,460] ||[461,463] name[464,469] ==/!=/===/!==[470,473] num[474,475] ||[476,478] ([479,480] name[480,483] ==/!=/===/!==[484,487] num[488,489] &&[490,492] name[493,496] ([496,497] name[497,502] )[502,503] )[503,504] ;[504,505] return[507,513] name[514,519] ;[519,520] }[521,522] [[523,524] null[524,528] ,[528,529] num[530,531] ,[531,532] num[533,534] ,[534,535] string[536,542|537,541]="text" ][542,543] .[543,544] name[544,551] ([551,552] function[552,560] ([561,562] name[562,567] )[567,568] {[569,570] name[572,575] .[575,576] name[576,580] ([580,581] name[581,587] ([587,588] name[588,595] ([595,596] name[596,601] )[601,602] )[602,603] )[603,604] ;[604,605] name[607,610] .[610,611] name[611,615] ([615,616] name[616,622] ([622,623] name[623,628] ([628,629] name[629,634] )[634,635] )[635,636] )[636,637] ;[637,638] }[639,640] )[640,641] ;[641,642] name[643,650] .[650,651] name[651,654] ([654,655] name[655,658] .[658,659] name[659,663] ([663,664] )[664,665] )[665,666] ;[666,667] end=668
```

## parses: tree

```
Program[0,668] sourceType="module"
  body[0]: VariableDeclaration[87,100] kind="var"
    declarations: VariableDeclarator[91,99]
      id: Identifier[91,94] name="log"
      init: ArrayExpression[97,99]
  body[1]: FunctionDeclaration[101,188]
    id: Identifier[110,114] name="make"
    params: Identifier[115,120] name="value"
    body: BlockStatement[122,188]
      body[0]: ExpressionStatement[125,158]
        expression: CallExpression[125,157]
          callee: MemberExpression[125,133]
            object: Identifier[125,128] name="log"
            property: Identifier[129,133] name="push"
          arguments: BinaryExpression[134,156] operator="+"
            left: Literal[134,140] value="make" raw="\"make\""
            right: CallExpression[143,156]
              callee: Identifier[143,149] name="String"
              arguments: Identifier[150,155] name="value"
      body[1]: ReturnStatement[160,186]
        argument: ConditionalExpression[167,185]
          test: Identifier[167,172] name="value"
          consequent: Literal[175,176] value=0 raw="0"
          alternate: Literal[179,185] value="made" raw="\"made\""
  body[2]: FunctionDeclaration[189,261]
    id: Identifier[198,201] name="hit"
    params: Identifier[202,207] name="value"
    body: BlockStatement[209,261]
      body[0]: ExpressionStatement[212,244]
        expression: CallExpression[212,243]
          callee: MemberExpression[212,220]
            object: Identifier[212,215] name="log"
            property: Identifier[216,220] name="push"
          arguments: BinaryExpression[221,242] operator="+"
            left: Literal[221,226] value="hit" raw="\"hit\""
            right: CallExpression[229,242]
              callee: Identifier[229,235] name="String"
              arguments: Identifier[236,241] name="value"
      body[1]: ReturnStatement[246,259]
        argument: Identifier[253,258] name="value"
  body[3]: FunctionDeclaration[262,385]
    id: Identifier[271,278] name="nullish"
    params: Identifier[279,284] name="value"
    body: BlockStatement[286,385]
      body[0]: VariableDeclaration[289,301] kind="var"
        declarations: VariableDeclarator[293,300]
          id: Identifier[293,296] name="one"
          init: Literal[299,300] value=1 raw="1"
      body[1]: ExpressionStatement[303,330]
        expression: AssignmentExpression[303,329] operator="="
          left: Identifier[303,308] name="value"
          right: LogicalExpression[311,329] operator="??"
            left: CallExpression[311,322]
              callee: Identifier[311,315] name="make"
              arguments: Identifier[316,321] name="value"
            right: Identifier[326,329] name="one"
      body[2]: ExpressionStatement[332,383]
        expression: LogicalExpression[332,382] operator="||"
          left: LogicalExpression[332,353] operator="||"
            left: UnaryExpression[332,338] prefix operator="!"
              argument: Identifier[333,338] name="value"
            right: BinaryExpression[342,353] operator="!=="
              left: Identifier[342,347] name="value"
              right: Literal[352,353] value=0 raw="0"
          right: LogicalExpression[358,381] operator="&&"
            left: BinaryExpression[358,367] operator="==="
              left: Identifier[358,361] name="one"
              right: Literal[366,367] value=0 raw="0"
            right: CallExpression[371,381]
              callee: Identifier[371,374] name="hit"
              arguments: Identifier[375,380] name="value"
  body[4]: FunctionDeclaration[386,522]
    id: Identifier[395,400] name="plain"
    params: Identifier[401,406] name="value"
    body: BlockStatement[408,522]
      body[0]: VariableDeclaration[411,423] kind="var"
        declarations: VariableDeclarator[415,422]
          id: Identifier[415,418] name="one"
          init: Literal[421,422] value=1 raw="1"
      body[1]: ExpressionStatement[425,452]
        expression: AssignmentExpression[425,451] operator="="
          left: Identifier[425,430] name="value"
          right: LogicalExpression[433,451] operator="||"
            left: CallExpression[433,444]
              callee: Identifier[433,437] name="make"
              arguments: Identifier[438,443] name="value"
            right: Identifier[448,451] name="one"
      body[2]: ExpressionStatement[454,505]
        expression: LogicalExpression[454,504] operator="||"
          left: LogicalExpression[454,475] operator="||"
            left: UnaryExpression[454,460] prefix operator="!"
              argument: Identifier[455,460] name="value"
            right: BinaryExpression[464,475] operator="!=="
              left: Identifier[464,469] name="value"
              right: Literal[474,475] value=0 raw="0"
          right: LogicalExpression[480,503] operator="&&"
            left: BinaryExpression[480,489] operator="==="
              left: Identifier[480,483] name="one"
              right: Literal[488,489] value=0 raw="0"
            right: CallExpression[493,503]
              callee: Identifier[493,496] name="hit"
              arguments: Identifier[497,502] name="value"
      body[3]: ReturnStatement[507,520]
        argument: Identifier[514,519] name="value"
  body[5]: ExpressionStatement[523,642]
    expression: CallExpression[523,641]
      callee: MemberExpression[523,551]
        object: ArrayExpression[523,543]
          elements[0]: Literal[524,528] raw="null"
          elements[1]: Literal[530,531] value=0 raw="0"
          elements[2]: Literal[533,534] value=1 raw="1"
          elements[3]: Literal[536,542] value="text" raw="\"text\""
        property: Identifier[544,551] name="forEach"
      arguments: FunctionExpression[552,640]
        params: Identifier[562,567] name="value"
        body: BlockStatement[569,640]
          body[0]: ExpressionStatement[572,605]
            expression: CallExpression[572,604]
              callee: MemberExpression[572,580]
                object: Identifier[572,575] name="log"
                property: Identifier[576,580] name="push"
              arguments: CallExpression[581,603]
                callee: Identifier[581,587] name="String"
                arguments: CallExpression[588,602]
                  callee: Identifier[588,595] name="nullish"
                  arguments: Identifier[596,601] name="value"
          body[1]: ExpressionStatement[607,638]
            expression: CallExpression[607,637]
              callee: MemberExpression[607,615]
                object: Identifier[607,610] name="log"
                property: Identifier[611,615] name="push"
              arguments: CallExpression[616,636]
                callee: Identifier[616,622] name="String"
                arguments: CallExpression[623,635]
                  callee: Identifier[623,628] name="plain"
                  arguments: Identifier[629,634] name="value"
  body[6]: ExpressionStatement[643,667]
    expression: CallExpression[643,666]
      callee: MemberExpression[643,654]
        object: Identifier[643,650] name="console"
        property: Identifier[651,654] name="log"
      arguments: CallExpression[655,665]
        callee: MemberExpression[655,663]
          object: Identifier[655,658] name="log"
          property: Identifier[659,663] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function make(value) {
  log.push("make" + String(value));
  return value ? 0 : "made";
}
function hit(value) {
  log.push("hit" + String(value));
  return value;
}
function nullish(value) {
  var one = 1;
  value = make(value) ?? one;
  !value || value !== 0 || one === 0 && hit(value);
}
function plain(value) {
  var one = 1;
  value = make(value) || one;
  !value || value !== 0 || one === 0 && hit(value);
  return value;
}
[null, 0, 1, "text"].forEach(function (value) {
  log.push(String(nullish(value)));
  log.push(String(plain(value)));
});
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function make(value){log.push("make"+String(value));return value?0:"made"}function hit(value){log.push("hit"+String(value));return value}function nullish(value){var one=1;value=make(value)??one;!value||value!==0||one===0&&hit(value)}function plain(value){var one=1;value=make(value)||one;!value||value!==0||one===0&&hit(value);return value}[null,0,1,"text"].forEach(function(value){log.push(String(nullish(value)));log.push(String(plain(value)))});console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
var log=[];function make(e){return log.push("make"+String(e)),e?0:"made"}function hit(e){return log.push("hit"+String(e)),e}function nullish(e){(e=make(e)??1)&&!1}function plain(e){return(e=make(e)||1)&&!1,e}[null,0,1,"text"].forEach(function(e){log.push(String(nullish(e))),log.push(String(plain(e)))}),console.log(log.join());
```

## prints {"mode":"minify","sourceType":"module","compress":{"passes":2},"mangle":{}}: code

```
var e=[];function l(l){return e.push("make"+String(l)),l?0:"made"}function u(l){return e.push("hit"+String(l)),l}[null,0,1,"text"].forEach(function(a){e.push(String(function(e){(e=l(e)??1)&&!1}(a))),e.push(String(function(e){return(e=l(e)||1)&&!1,e}(a)))}),console.log(e.join());
```

## prints {"mode":"copy"}: code

```
// A left side printing as one of its parts keeps its group past the swapped operator.
var log = [];
function make(value) {
	log.push("make" + String(value));
	return value ? 0 : "made";
}
function hit(value) {
	log.push("hit" + String(value));
	return value;
}
function nullish(value) {
	var one = 1;
	value = make(value) ?? one;
	!value || value !== 0 || (one === 0 && hit(value));
}
function plain(value) {
	var one = 1;
	value = make(value) || one;
	!value || value !== 0 || (one === 0 && hit(value));
	return value;
}
[null, 0, 1, "text"].forEach(function (value) {
	log.push(String(nullish(value)));
	log.push(String(plain(value)));
});
console.log(log.join());

```
