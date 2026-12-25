## tokenizes: tokens

```
comment[0,78|2,78|0,2]// comment[79,140|81,140|79,81]// const[141,146] name[147,150] =[151,152] [[153,154] ][154,155] ;[155,156] const[157,162] name[163,170] =[171,172] ([173,174] name[174,177] )[177,178] =>[179,181] {[182,183] try[185,188] {[189,190] name[193,196] .[196,197] name[197,201] ([201,202] name[202,205] ([205,206] )[206,207] )[207,208] ;[208,209] }[211,212] catch[213,218] ([219,220] name[220,225] )[225,226] {[227,228] name[231,234] .[234,235] name[235,239] ([239,240] name[240,245] .[245,246] name[246,250] )[250,251] ;[251,252] }[254,255] }[256,257] ;[257,258] const[259,264] name[265,270] =[271,272] function[273,281] ([282,283] name[285,290] =[291,292] ([293,294] ([294,295] )[295,296] =>[297,299] {[300,301] ([304,305] ([305,306] )[306,307] =>[308,310] num[311,312] )[312,313] ([313,314] name[314,320] )[320,321] ;[321,322] }[324,325] )[325,326] ([326,327] )[327,328] ,[328,329] name[331,337] )[338,339] {[340,341] }[341,342] ;[342,343] const[344,349] name[350,358] =[359,360] function[361,369] ([370,371] name[371,376] =[377,378] ([379,380] ([380,381] )[381,382] =>[383,385] num[386,387] )[387,388] ([388,389] name[389,395] )[395,396] ,[396,397] name[398,404] )[404,405] {[406,407] return[409,415] name[416,421] ;[421,422] }[423,424] ;[424,425] const[426,431] name[432,435] =[436,437] function[438,446] ([447,448] name[448,453] =[454,455] ([456,457] ([457,458] name[458,463] )[463,464] =>[465,467] name[468,473] )[473,474] ([474,475] name[475,480] )[480,481] )[481,482] {[483,484] return[486,492] name[493,498] ;[498,499] }[500,501] ;[501,502] const[503,508] name[509,516] =[517,518] function[519,527] ([528,529] name[529,534] ,[534,535] name[536,542] =[543,544] ([545,546] ([546,547] name[547,552] )[552,553] =>[554,556] name[557,562] +/-[563,564] num[565,566] )[566,567] ([567,568] name[568,573] )[573,574] )[574,575] {[576,577] return[579,585] name[586,592] ;[592,593] }[594,595] ;[595,596] name[597,604] ([604,605] ([605,606] )[606,607] =>[608,610] {[611,612] if[614,616] ([617,618] name[618,623] ([623,624] ...[624,627] [[627,628] ][628,629] )[629,630] )[630,631] ;[631,632] }[633,634] )[634,635] ;[635,636] name[637,644] ([644,645] ([645,646] )[646,647] =>[648,650] name[651,659] ([659,660] name[660,669] ,[669,670] num[671,672] )[672,673] )[673,674] ;[674,675] name[676,683] ([683,684] ([684,685] )[685,686] =>[687,689] name[690,698] ([698,699] num[699,700] ,[700,701] num[702,703] )[703,704] )[704,705] ;[705,706] name[707,714] ([714,715] ([715,716] )[716,717] =>[718,720] name[721,724] ([724,725] )[725,726] )[726,727] ;[727,728] name[729,736] ([736,737] ([737,738] )[738,739] =>[740,742] name[743,750] ([750,751] num[751,752] )[752,753] )[753,754] ;[754,755] name[756,763] .[763,764] name[764,767] ([767,768] name[768,771] .[771,772] name[772,776] ([776,777] )[777,778] )[778,779] ;[779,780] end=781
```

## parses: tree

```
Program[0,781] sourceType="module"
  body[0]: VariableDeclaration[141,156] kind="const"
    declarations: VariableDeclarator[147,155]
      id: Identifier[147,150] name="log"
      init: ArrayExpression[153,155]
  body[1]: VariableDeclaration[157,258] kind="const"
    declarations: VariableDeclarator[163,257]
      id: Identifier[163,170] name="attempt"
      init: ArrowFunctionExpression[173,257]
        params: Identifier[174,177] name="run"
        body: BlockStatement[182,257]
          body: TryStatement[185,255]
            block: BlockStatement[189,212]
              body: ExpressionStatement[193,209]
                expression: CallExpression[193,208]
                  callee: MemberExpression[193,201]
                    object: Identifier[193,196] name="log"
                    property: Identifier[197,201] name="push"
                  arguments: CallExpression[202,207]
                    callee: Identifier[202,205] name="run"
            handler: CatchClause[213,255]
              param: Identifier[220,225] name="error"
              body: BlockStatement[227,255]
                body: ExpressionStatement[231,252]
                  expression: CallExpression[231,251]
                    callee: MemberExpression[231,239]
                      object: Identifier[231,234] name="log"
                      property: Identifier[235,239] name="push"
                    arguments: MemberExpression[240,250]
                      object: Identifier[240,245] name="error"
                      property: Identifier[246,250] name="name"
  body[2]: VariableDeclaration[259,343] kind="const"
    declarations: VariableDeclarator[265,342]
      id: Identifier[265,270] name="later"
      init: FunctionExpression[273,342]
        params[0]: AssignmentPattern[285,328]
          left: Identifier[285,290] name="first"
          right: CallExpression[293,328]
            callee: ArrowFunctionExpression[294,325]
              body: BlockStatement[300,325]
                body: ExpressionStatement[304,322]
                  expression: CallExpression[304,321]
                    callee: ArrowFunctionExpression[305,312] expression
                      body: Literal[311,312] value=1 raw="1"
                    arguments: Identifier[314,320] name="second"
        params[1]: Identifier[331,337] name="second"
        body: BlockStatement[340,342]
  body[3]: VariableDeclaration[344,425] kind="const"
    declarations: VariableDeclarator[350,424]
      id: Identifier[350,358] name="returned"
      init: FunctionExpression[361,424]
        params[0]: AssignmentPattern[371,396]
          left: Identifier[371,376] name="first"
          right: CallExpression[379,396]
            callee: ArrowFunctionExpression[380,387] expression
              body: Literal[386,387] value=1 raw="1"
            arguments: Identifier[389,395] name="second"
        params[1]: Identifier[398,404] name="second"
        body: BlockStatement[406,424]
          body: ReturnStatement[409,422]
            argument: Identifier[416,421] name="first"
  body[4]: VariableDeclaration[426,502] kind="const"
    declarations: VariableDeclarator[432,501]
      id: Identifier[432,435] name="own"
      init: FunctionExpression[438,501]
        params: AssignmentPattern[448,481]
          left: Identifier[448,453] name="first"
          right: CallExpression[456,481]
            callee: ArrowFunctionExpression[457,473] expression
              params: Identifier[458,463] name="value"
              body: Identifier[468,473] name="value"
            arguments: Identifier[475,480] name="first"
        body: BlockStatement[483,501]
          body: ReturnStatement[486,499]
            argument: Identifier[493,498] name="first"
  body[5]: VariableDeclaration[503,596] kind="const"
    declarations: VariableDeclarator[509,595]
      id: Identifier[509,516] name="earlier"
      init: FunctionExpression[519,595]
        params[0]: Identifier[529,534] name="first"
        params[1]: AssignmentPattern[536,574]
          left: Identifier[536,542] name="second"
          right: CallExpression[545,574]
            callee: ArrowFunctionExpression[546,566] expression
              params: Identifier[547,552] name="value"
              body: BinaryExpression[557,566] operator="+"
                left: Identifier[557,562] name="value"
                right: Literal[565,566] value=1 raw="1"
            arguments: Identifier[568,573] name="first"
        body: BlockStatement[576,595]
          body: ReturnStatement[579,593]
            argument: Identifier[586,592] name="second"
  body[6]: ExpressionStatement[597,636]
    expression: CallExpression[597,635]
      callee: Identifier[597,604] name="attempt"
      arguments: ArrowFunctionExpression[605,634]
        body: BlockStatement[611,634]
          body: IfStatement[614,632]
            test: CallExpression[618,630]
              callee: Identifier[618,623] name="later"
              arguments: SpreadElement[624,629]
                argument: ArrayExpression[627,629]
            consequent: EmptyStatement[631,632]
  body[7]: ExpressionStatement[637,675]
    expression: CallExpression[637,674]
      callee: Identifier[637,644] name="attempt"
      arguments: ArrowFunctionExpression[645,673] expression
        body: CallExpression[651,673]
          callee: Identifier[651,659] name="returned"
          arguments[0]: Identifier[660,669] name="undefined"
          arguments[1]: Literal[671,672] value=2 raw="2"
  body[8]: ExpressionStatement[676,706]
    expression: CallExpression[676,705]
      callee: Identifier[676,683] name="attempt"
      arguments: ArrowFunctionExpression[684,704] expression
        body: CallExpression[690,704]
          callee: Identifier[690,698] name="returned"
          arguments[0]: Literal[699,700] value=3 raw="3"
          arguments[1]: Literal[702,703] value=2 raw="2"
  body[9]: ExpressionStatement[707,728]
    expression: CallExpression[707,727]
      callee: Identifier[707,714] name="attempt"
      arguments: ArrowFunctionExpression[715,726] expression
        body: CallExpression[721,726]
          callee: Identifier[721,724] name="own"
  body[10]: ExpressionStatement[729,755]
    expression: CallExpression[729,754]
      callee: Identifier[729,736] name="attempt"
      arguments: ArrowFunctionExpression[737,753] expression
        body: CallExpression[743,753]
          callee: Identifier[743,750] name="earlier"
          arguments: Literal[751,752] value=4 raw="4"
  body[11]: ExpressionStatement[756,780]
    expression: CallExpression[756,779]
      callee: MemberExpression[756,767]
        object: Identifier[756,763] name="console"
        property: Identifier[764,767] name="log"
      arguments: CallExpression[768,778]
        callee: MemberExpression[768,776]
          object: Identifier[768,771] name="log"
          property: Identifier[772,776] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const attempt = (run) => {
  try {
    log.push(run());
  } catch (error) {
    log.push(error.name);
  }
};
const later = function (
  first =
    (
      () => {
        (() => 1)(second);
      }
    )(),
  second
) {};
const returned = function (first = (() => 1)(second), second) {
  return first;
};
const own = function (first = ((value) => value)(first)) {
  return first;
};
const earlier = function (first, second = ((value) => value + 1)(first)) {
  return second;
};
attempt(() => {
  if (later(...[])) ;
});
attempt(() => returned(undefined, 2));
attempt(() => returned(3, 2));
attempt(() => own());
attempt(() => earlier(4));
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];const attempt=run=>{try{log.push(run())}catch(error){log.push(error.name)}};const later=function(first=(()=>{(()=>1)(second)})(),second){};const returned=function(first=(()=>1)(second),second){return first};const own=function(first=(value=>value)(first)){return first};const earlier=function(first,second=(value=>value+1)(first)){return second};attempt(()=>{if(later(...[]));});attempt(()=>returned(undefined,2));attempt(()=>returned(3,2));attempt(()=>own());attempt(()=>earlier(4));console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const log=[],attempt=run=>{try{log.push(run())}catch(error){log.push(error.name)}},later=function(first=(()=>{second})(),second){},returned=function(first=(second,1),second){return first},own=function(first=(value=>value)(first)){return first},earlier=function(first,second=first+1){return second};attempt(()=>{later()}),attempt(()=>returned(void 0,2)),attempt(()=>returned(3,2)),attempt(()=>own()),attempt(()=>earlier(4)),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
// A default passing a parameter declared after it throws, though the function
// it passes it to reads none; one declared before it is set.
const log = [];
const attempt = (run) => {
	try {
		log.push(run());
	} catch (error) {
		log.push(error.name);
	}
};
const later = function (
	first = (() => {
		(() => 1)(second);
	})(),
	second
) {};
const returned = function (first = (() => 1)(second), second) {
	return first;
};
const own = function (first = ((value) => value)(first)) {
	return first;
};
const earlier = function (first, second = ((value) => value + 1)(first)) {
	return second;
};
attempt(() => {
	if (later(...[]));
});
attempt(() => returned(undefined, 2));
attempt(() => returned(3, 2));
attempt(() => own());
attempt(() => earlier(4));
console.log(log.join());

```
