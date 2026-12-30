## tokenizes: tokens

```
comment[0,76|2,76|0,2]// comment[77,109|79,109|77,79]// const[110,115] name[116,120] =[121,122] ([123,124] name[124,127] )[127,128] =>[129,131] {[132,133] var[135,138] name[139,146] =[147,148] class[149,154] extends[155,162] name[163,168] {[169,170] }[170,171] ;[171,172] var[174,177] name[178,183] =[184,185] name[186,193] ;[193,194] var[196,199] name[200,205] ,[205,206] name[207,210] ,[210,211] name[212,217] ;[217,218] name[220,225] =[226,227] num[228,229] ;[229,230] name[232,237] =[238,239] name[240,245] ;[245,246] name[248,251] =[252,253] class[254,259] {[260,261] name[264,275] ([275,276] name[276,281] )[281,282] {[283,284] this[288,292] .[292,293] name[293,298] =[299,300] name[301,306] ||[307,309] name[310,315] ;[315,316] }[319,320] name[323,327] ([327,328] )[328,329] {[330,331] throw[335,340] new[341,344] name[345,350] ([350,351] this[351,355] .[355,356] name[356,361] )[361,362] ;[362,363] }[366,367] }[369,370] ;[370,371] var[373,376] name[377,381] =[382,383] name[384,387] ;[387,388] name[390,393] ([393,394] name[394,397] ,[397,398] name[399,404] )[404,405] ;[405,406] return[408,414] name[415,419] ;[419,420] }[421,422] ;[422,423] const[424,429] name[430,433] =[434,435] name[436,440] ([440,441] ([441,442] )[442,443] =>[444,446] {[447,448] }[448,449] )[449,450] ;[450,451] name[452,459] .[459,460] name[460,463] ([463,464] new[464,467] name[468,471] ([471,472] )[472,473] .[473,474] name[474,479] ,[479,480] new[481,484] name[485,488] ([488,489] num[489,490] )[490,491] .[491,492] name[492,497] )[497,498] ;[498,499] try[500,503] {[504,505] new[507,510] name[511,514] ([514,515] num[515,516] )[516,517] .[517,518] name[518,522] ([522,523] )[523,524] ;[524,525] }[526,527] catch[528,533] ([534,535] name[535,540] )[540,541] {[542,543] name[545,552] .[552,553] name[553,556] ([556,557] name[557,562] .[562,563] name[563,570] )[570,571] ;[571,572] }[573,574] const[575,580] name[581,588] =[589,590] ([591,592] )[592,593] =>[594,596] {[597,598] name[600,603] name[604,607] ;[607,608] name[610,613] =[614,615] ([616,617] ([617,618] )[618,619] =>[620,622] typeof[623,629] name[630,633] )[633,634] ([634,635] )[635,636] ;[636,637] name[639,642] name[643,648] ,[648,649] name[650,656] ;[656,657] name[659,664] =[665,666] num[667,668] ;[668,669] name[671,677] =[678,679] name[680,685] +/-[686,687] num[688,689] ;[689,690] name[692,695] name[696,700] ;[700,701] name[703,707] =[708,709] ([710,711] )[711,712] =>[713,715] name[716,720] ;[720,721] return[723,729] [[730,731] name[731,734] ,[734,735] name[736,741] ,[741,742] name[743,749] ,[749,750] name[751,755] ([755,756] )[756,757] ==/!=/===/!==[758,761] name[762,766] ][766,767] .[767,768] name[768,772] ([772,773] )[773,774] ;[774,775] }[776,777] ;[777,778] name[779,786] .[786,787] name[787,790] ([790,791] name[791,798] ([798,799] )[799,800] )[800,801] ;[801,802] const[803,808] name[809,818] =[819,820] ([821,822] name[822,827] )[827,828] =>[829,831] {[832,833] name[835,838] name[839,843] ;[843,844] for[846,849] ([850,851] name[851,855] =[856,857] ([858,859] )[859,860] =>[861,863] name[864,868] ;[868,869] name[870,875] </>/<=/>=[876,877] num[878,879] ;[879,880] name[881,886] ++/--[886,888] )[888,889] ;[889,890] return[892,898] typeof[899,905] name[906,910] ([910,911] )[911,912] ;[912,913] }[914,915] ;[915,916] name[917,924] .[924,925] name[925,928] ([928,929] name[929,938] ([938,939] num[939,940] )[940,941] )[941,942] ;[942,943] const[944,949] name[950,957] =[958,959] ([960,961] )[961,962] =>[963,965] {[966,967] var[969,972] name[973,978] =[979,980] num[981,982] ;[982,983] name[985,988] name[989,995] ;[995,996] name[998,1003] _=[1004,1006] num[1007,1008] ;[1008,1009] return[1011,1017] name[1018,1023] ;[1023,1024] }[1025,1026] ;[1026,1027] name[1028,1035] .[1035,1036] name[1036,1039] ([1039,1040] name[1040,1047] ([1047,1048] )[1048,1049] )[1049,1050] ;[1050,1051] end=1052
```

## parses: tree

```
Program[0,1052] sourceType="module"
  body[0]: VariableDeclaration[110,423] kind="const"
    declarations: VariableDeclarator[116,422]
      id: Identifier[116,120] name="make"
      init: ArrowFunctionExpression[123,422]
        params: Identifier[124,127] name="ask"
        body: BlockStatement[132,422]
          body[0]: VariableDeclaration[135,172] kind="var"
            declarations: VariableDeclarator[139,171]
              id: Identifier[139,146] name="Failure"
              init: ClassExpression[149,171]
                superClass: Identifier[163,168] name="Error"
                body: ClassBody[169,171]
          body[1]: VariableDeclaration[174,194] kind="var"
            declarations: VariableDeclarator[178,193]
              id: Identifier[178,183] name="Alias"
              init: Identifier[186,193] name="Failure"
          body[2]: VariableDeclaration[196,218] kind="var"
            declarations[0]: VariableDeclarator[200,205]
              id: Identifier[200,205] name="limit"
            declarations[1]: VariableDeclarator[207,210]
              id: Identifier[207,210] name="Job"
            declarations[2]: VariableDeclarator[212,217]
              id: Identifier[212,217] name="Other"
          body[3]: ExpressionStatement[220,230]
            expression: AssignmentExpression[220,229] operator="="
              left: Identifier[220,225] name="limit"
              right: Literal[228,229] value=5 raw="5"
          body[4]: ExpressionStatement[232,246]
            expression: AssignmentExpression[232,245] operator="="
              left: Identifier[232,237] name="Other"
              right: Identifier[240,245] name="Alias"
          body[5]: ExpressionStatement[248,371]
            expression: AssignmentExpression[248,370] operator="="
              left: Identifier[248,251] name="Job"
              right: ClassExpression[254,370]
                body: ClassBody[260,370]
                  body[0]: MethodDefinition[264,320] kind="constructor"
                    key: Identifier[264,275] name="constructor"
                    value: FunctionExpression[275,320]
                      params: Identifier[276,281] name="value"
                      body: BlockStatement[283,320]
                        body: ExpressionStatement[288,316]
                          expression: AssignmentExpression[288,315] operator="="
                            left: MemberExpression[288,298]
                              object: ThisExpression[288,292]
                              property: Identifier[293,298] name="value"
                            right: LogicalExpression[301,315] operator="||"
                              left: Identifier[301,306] name="value"
                              right: Identifier[310,315] name="limit"
                  body[1]: MethodDefinition[323,367] kind="method"
                    key: Identifier[323,327] name="fail"
                    value: FunctionExpression[327,367]
                      body: BlockStatement[330,367]
                        body: ThrowStatement[335,363]
                          argument: NewExpression[341,362]
                            callee: Identifier[345,350] name="Other"
                            arguments: MemberExpression[351,361]
                              object: ThisExpression[351,355]
                              property: Identifier[356,361] name="value"
          body[6]: VariableDeclaration[373,388] kind="var"
            declarations: VariableDeclarator[377,387]
              id: Identifier[377,381] name="Last"
              init: Identifier[384,387] name="Job"
          body[7]: ExpressionStatement[390,406]
            expression: CallExpression[390,405]
              callee: Identifier[390,393] name="ask"
              arguments[0]: Identifier[394,397] name="Job"
              arguments[1]: Identifier[399,404] name="Alias"
          body[8]: ReturnStatement[408,420]
            argument: Identifier[415,419] name="Last"
  body[1]: VariableDeclaration[424,451] kind="const"
    declarations: VariableDeclarator[430,450]
      id: Identifier[430,433] name="Job"
      init: CallExpression[436,450]
        callee: Identifier[436,440] name="make"
        arguments: ArrowFunctionExpression[441,449]
          body: BlockStatement[447,449]
  body[2]: ExpressionStatement[452,499]
    expression: CallExpression[452,498]
      callee: MemberExpression[452,463]
        object: Identifier[452,459] name="console"
        property: Identifier[460,463] name="log"
      arguments[0]: MemberExpression[464,479]
        object: NewExpression[464,473]
          callee: Identifier[468,471] name="Job"
        property: Identifier[474,479] name="value"
      arguments[1]: MemberExpression[481,497]
        object: NewExpression[481,491]
          callee: Identifier[485,488] name="Job"
          arguments: Literal[489,490] value=2 raw="2"
        property: Identifier[492,497] name="value"
  body[3]: TryStatement[500,574]
    block: BlockStatement[504,527]
      body: ExpressionStatement[507,525]
        expression: CallExpression[507,524]
          callee: MemberExpression[507,522]
            object: NewExpression[507,517]
              callee: Identifier[511,514] name="Job"
              arguments: Literal[515,516] value=3 raw="3"
            property: Identifier[518,522] name="fail"
    handler: CatchClause[528,574]
      param: Identifier[535,540] name="error"
      body: BlockStatement[542,574]
        body: ExpressionStatement[545,572]
          expression: CallExpression[545,571]
            callee: MemberExpression[545,556]
              object: Identifier[545,552] name="console"
              property: Identifier[553,556] name="log"
            arguments: MemberExpression[557,570]
              object: Identifier[557,562] name="error"
              property: Identifier[563,570] name="message"
  body[4]: VariableDeclaration[575,778] kind="const"
    declarations: VariableDeclarator[581,777]
      id: Identifier[581,588] name="lexical"
      init: ArrowFunctionExpression[591,777]
        body: BlockStatement[597,777]
          body[0]: VariableDeclaration[600,608] kind="let"
            declarations: VariableDeclarator[604,607]
              id: Identifier[604,607] name="own"
          body[1]: ExpressionStatement[610,637]
            expression: AssignmentExpression[610,636] operator="="
              left: Identifier[610,613] name="own"
              right: CallExpression[616,636]
                callee: ArrowFunctionExpression[617,633] expression
                  body: UnaryExpression[623,633] prefix operator="typeof"
                    argument: Identifier[630,633] name="own"
          body[2]: VariableDeclaration[639,657] kind="let"
            declarations[0]: VariableDeclarator[643,648]
              id: Identifier[643,648] name="first"
            declarations[1]: VariableDeclarator[650,656]
              id: Identifier[650,656] name="second"
          body[3]: ExpressionStatement[659,669]
            expression: AssignmentExpression[659,668] operator="="
              left: Identifier[659,664] name="first"
              right: Literal[667,668] value=1 raw="1"
          body[4]: ExpressionStatement[671,690]
            expression: AssignmentExpression[671,689] operator="="
              left: Identifier[671,677] name="second"
              right: BinaryExpression[680,689] operator="+"
                left: Identifier[680,685] name="first"
                right: Literal[688,689] value=1 raw="1"
          body[5]: VariableDeclaration[692,701] kind="let"
            declarations: VariableDeclarator[696,700]
              id: Identifier[696,700] name="last"
          body[6]: ExpressionStatement[703,721]
            expression: AssignmentExpression[703,720] operator="="
              left: Identifier[703,707] name="last"
              right: ArrowFunctionExpression[710,720] expression
                body: Identifier[716,720] name="last"
          body[7]: ReturnStatement[723,775]
            argument: CallExpression[730,774]
              callee: MemberExpression[730,772]
                object: ArrayExpression[730,767]
                  elements[0]: Identifier[731,734] name="own"
                  elements[1]: Identifier[736,741] name="first"
                  elements[2]: Identifier[743,749] name="second"
                  elements[3]: BinaryExpression[751,766] operator="==="
                    left: CallExpression[751,757]
                      callee: Identifier[751,755] name="last"
                    right: Identifier[762,766] name="last"
                property: Identifier[768,772] name="join"
  body[5]: ExpressionStatement[779,802]
    expression: CallExpression[779,801]
      callee: MemberExpression[779,790]
        object: Identifier[779,786] name="console"
        property: Identifier[787,790] name="log"
      arguments: CallExpression[791,800]
        callee: Identifier[791,798] name="lexical"
  body[6]: VariableDeclaration[803,916] kind="const"
    declarations: VariableDeclarator[809,915]
      id: Identifier[809,818] name="recursive"
      init: ArrowFunctionExpression[821,915]
        params: Identifier[822,827] name="count"
        body: BlockStatement[832,915]
          body[0]: VariableDeclaration[835,844] kind="let"
            declarations: VariableDeclarator[839,843]
              id: Identifier[839,843] name="read"
          body[1]: ForStatement[846,890]
            init: AssignmentExpression[851,868] operator="="
              left: Identifier[851,855] name="read"
              right: ArrowFunctionExpression[858,868] expression
                body: Identifier[864,868] name="read"
            test: BinaryExpression[870,879] operator=">"
              left: Identifier[870,875] name="count"
              right: Literal[878,879] value=0 raw="0"
            update: UpdateExpression[881,888] operator="--"
              argument: Identifier[881,886] name="count"
            body: EmptyStatement[889,890]
          body[2]: ReturnStatement[892,913]
            argument: UnaryExpression[899,912] prefix operator="typeof"
              argument: CallExpression[906,912]
                callee: Identifier[906,910] name="read"
  body[7]: ExpressionStatement[917,943]
    expression: CallExpression[917,942]
      callee: MemberExpression[917,928]
        object: Identifier[917,924] name="console"
        property: Identifier[925,928] name="log"
      arguments: CallExpression[929,941]
        callee: Identifier[929,938] name="recursive"
        arguments: Literal[939,940] value=2 raw="2"
  body[8]: VariableDeclaration[944,1027] kind="const"
    declarations: VariableDeclarator[950,1026]
      id: Identifier[950,957] name="counted"
      init: ArrowFunctionExpression[960,1026]
        body: BlockStatement[966,1026]
          body[0]: VariableDeclaration[969,983] kind="var"
            declarations: VariableDeclarator[973,982]
              id: Identifier[973,978] name="total"
              init: Literal[981,982] value=1 raw="1"
          body[1]: VariableDeclaration[985,996] kind="let"
            declarations: VariableDeclarator[989,995]
              id: Identifier[989,995] name="unread"
          body[2]: ExpressionStatement[998,1009]
            expression: AssignmentExpression[998,1008] operator="+="
              left: Identifier[998,1003] name="total"
              right: Literal[1007,1008] value=2 raw="2"
          body[3]: ReturnStatement[1011,1024]
            argument: Identifier[1018,1023] name="total"
  body[9]: ExpressionStatement[1028,1051]
    expression: CallExpression[1028,1050]
      callee: MemberExpression[1028,1039]
        object: Identifier[1028,1035] name="console"
        property: Identifier[1036,1039] name="log"
      arguments: CallExpression[1040,1049]
        callee: Identifier[1040,1047] name="counted"
```

## prints {"mode":"beautify"}: code

```
const make = (ask) => {
  var Failure = class extends Error {};
  var Alias = Failure;
  var limit, Job, Other;
  limit = 5;
  Other = Alias;
  Job = class {
    constructor(value) {
      this.value = value || limit;
    }
    fail() {
      throw new Other(this.value);
    }
  };
  var Last = Job;
  ask(Job, Alias);
  return Last;
};
const Job = make(() => {});
console.log((new Job()).value, new Job(2).value);
try {
  new Job(3).fail();
} catch (error) {
  console.log(error.message);
}
const lexical = () => {
  let own;
  own = (() => typeof own)();
  let first, second;
  first = 1;
  second = first + 1;
  let last;
  last = () => last;
  return [own, first, second, last() === last].join();
};
console.log(lexical());
const recursive = (count) => {
  let read;
  for (read = () => read; count > 0; count--) ;
  return typeof read();
};
console.log(recursive(2));
const counted = () => {
  var total = 1;
  let unread;
  total += 2;
  return total;
};
console.log(counted());
```

## prints {"mode":"minify"}: code

```
const make=ask=>{var Failure=class extends Error{};var Alias=Failure;var limit,Job,Other;limit=5;Other=Alias;Job=class{constructor(value){this.value=value||limit}fail(){throw new Other(this.value)}};var Last=Job;ask(Job,Alias);return Last};const Job=make(()=>{});console.log((new Job).value,new Job(2).value);try{new Job(3).fail()}catch(error){console.log(error.message)}const lexical=()=>{let own;own=(()=>typeof own)();let first,second;first=1;second=first+1;let last;last=()=>last;return[own,first,second,last()===last].join()};console.log(lexical());const recursive=count=>{let read;for(read=()=>read;count>0;count--);return typeof read()};console.log(recursive(2));const counted=()=>{var total=1;let unread;total+=2;return total};console.log(counted());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const make=ask=>{var Failure=class extends Error{},Job;return ask(Job=class{constructor(value){this.value=value||5}fail(){throw new Failure(this.value)}},Failure),Job},Job=make(()=>{});console.log((new Job).value,new Job(2).value);try{new Job(3).fail()}catch(error){console.log(error.message)}const lexical=()=>{let own;own=typeof own;let first,second=(first=1)+1,last=()=>last;return[own,first,second,last()===last].join()};console.log(lexical());const recursive=count=>{let read=()=>read;for(;count>0;count--);return typeof read()};console.log(recursive(2));const counted=()=>3;console.log(counted());
```

## prints {"mode":"minify","ecma":2020,"compress":{"passes":2},"mangle":true}: code

```
const make=e=>{var o=class extends Error{},l;return e(l=class{constructor(e){this.value=e||5}fail(){throw new o(this.value)}},o),l},Job=make(()=>{});console.log((new Job).value,new Job(2).value);try{new Job(3).fail()}catch(e){console.log(e.message)}const lexical=()=>{let e;e=typeof e;let o,l=(o=1)+1,t=()=>t;return[e,o,l,t()===t].join()};console.log(lexical());const recursive=e=>{let o=()=>o;for(;e>0;e--);return typeof o()};console.log(recursive(2));const counted=()=>3;console.log(counted());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true},"toplevel":true}: code

```
let e=(e=>{var o=class extends Error{},t;return e(t=class{constructor(e){this.value=e||5}fail(){throw new o(this.value)}},o),t})(()=>{});console.log((new e).value,new e(2).value);try{new e(3).fail()}catch(e){console.log(e.message)}console.log((()=>{let e;e=typeof e;let o,t=(o=1)+1,l=()=>l;return[e,o,t,l()===l].join()})()),console.log((e=>{let o=()=>o;for(;e>0;e--);return typeof o()})(2)),console.log(3);
```

## prints {"mode":"copy"}: code

```
// A name declared bare is set where it is declared, once what stood between
// is gone, and reads as it did.
const make = (ask) => {
	var Failure = class extends Error {};
	var Alias = Failure;
	var limit, Job, Other;
	limit = 5;
	Other = Alias;
	Job = class {
		constructor(value) {
			this.value = value || limit;
		}
		fail() {
			throw new Other(this.value);
		}
	};
	var Last = Job;
	ask(Job, Alias);
	return Last;
};
const Job = make(() => {});
console.log(new Job().value, new Job(2).value);
try {
	new Job(3).fail();
} catch (error) {
	console.log(error.message);
}
const lexical = () => {
	let own;
	own = (() => typeof own)();
	let first, second;
	first = 1;
	second = first + 1;
	let last;
	last = () => last;
	return [own, first, second, last() === last].join();
};
console.log(lexical());
const recursive = (count) => {
	let read;
	for (read = () => read; count > 0; count--);
	return typeof read();
};
console.log(recursive(2));
const counted = () => {
	var total = 1;
	let unread;
	total += 2;
	return total;
};
console.log(counted());

```
