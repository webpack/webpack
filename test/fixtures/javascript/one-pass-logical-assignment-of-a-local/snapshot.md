## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,29] ([29,30] name[30,35] )[35,36] {[37,38] name[40,45] =[46,47] name[48,53] ||[54,56] {[57,58] name[59,63] :[63,64] true[65,69] }[70,71] ;[71,72] return[74,80] name[81,86] ;[86,87] }[88,89] function[90,98] name[99,103] ([103,104] name[104,109] )[109,110] {[111,112] name[114,119] =[120,121] name[122,127] &&[128,130] name[131,136] .[136,137] name[137,142] ;[142,143] name[145,148] .[148,149] name[149,153] ([153,154] name[154,159] )[159,160] ;[160,161] return[163,169] name[170,175] ;[175,176] }[177,178] function[179,187] name[188,195] ([195,196] name[196,201] ,[201,202] name[203,208] )[208,209] {[210,211] name[213,218] =[219,220] name[221,226] ??[227,229] ([230,231] name[231,236] ||[237,239] string[240,250|241,249]="fallback" )[250,251] ;[251,252] name[254,257] .[257,258] name[258,262] ([262,263] name[263,268] )[268,269] ;[269,270] return[272,278] name[279,284] ;[284,285] }[286,287] function[288,296] name[297,305] ([305,306] )[306,307] {[308,309] const[311,316] name[317,321] =[322,323] num[324,325] ;[325,326] try[328,331] {[332,333] comment[336,379|338,379|336,338]// name[382,386] =[387,388] name[389,393] ||[394,396] num[397,398] ;[398,399] }[401,402] catch[403,408] ([409,410] name[410,415] )[415,416] {[417,418] return[421,427] name[428,433] .[433,434] name[434,438] ;[438,439] }[441,442] return[444,450] name[451,455] ;[455,456] }[457,458] var[459,462] name[463,469] =[470,471] {[472,473] name[475,478] name[479,483] ([483,484] name[484,489] )[489,490] {[491,492] name[495,498] .[498,499] name[499,503] ([503,504] string[504,509|505,508]="set" )[509,510] ;[510,511] }[513,514] ,[514,515] name[517,520] name[521,525] ([525,526] )[526,527] {[528,529] return[532,538] num[539,540] ;[540,541] }[543,544] }[545,546] ;[546,547] name[548,554] .[554,555] name[555,559] =[560,561] name[562,568] .[568,569] name[569,573] ||[574,576] num[577,578] ;[578,579] name[580,587] .[587,588] name[588,591] ([591,592] name[594,600] ([600,601] num[601,602] )[602,603] ,[603,604] name[606,612] ([612,613] string[613,618|614,617]="set" )[618,619] ,[619,620] name[622,626] ([626,627] {[627,628] name[629,634] :[634,635] num[636,637] }[638,639] )[639,640] ,[640,641] name[643,647] ([647,648] null[648,652] )[652,653] ,[653,654] name[656,663] ([663,664] name[664,673] ,[673,674] num[675,676] )[676,677] ,[677,678] name[680,687] ([687,688] false[688,693] ,[693,694] num[695,696] )[696,697] ,[697,698] name[700,708] ([708,709] )[709,710] ,[710,711] name[713,716] )[717,718] ;[718,719] end=720
```

## parses: tree

```
Program[0,720] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,89]
    id: Identifier[23,29] name="either"
    params: Identifier[30,35] name="value"
    body: BlockStatement[37,89]
      body[0]: ExpressionStatement[40,72]
        expression: AssignmentExpression[40,71] operator="="
          left: Identifier[40,45] name="value"
          right: LogicalExpression[48,71] operator="||"
            left: Identifier[48,53] name="value"
            right: ObjectExpression[57,71]
              properties: Property[59,69] kind="init"
                key: Identifier[59,63] name="made"
                value: Literal[65,69] value=true raw="true"
      body[1]: ReturnStatement[74,87]
        argument: Identifier[81,86] name="value"
  body[2]: FunctionDeclaration[90,178]
    id: Identifier[99,103] name="both"
    params: Identifier[104,109] name="value"
    body: BlockStatement[111,178]
      body[0]: ExpressionStatement[114,143]
        expression: AssignmentExpression[114,142] operator="="
          left: Identifier[114,119] name="value"
          right: LogicalExpression[122,142] operator="&&"
            left: Identifier[122,127] name="value"
            right: MemberExpression[131,142]
              object: Identifier[131,136] name="value"
              property: Identifier[137,142] name="inner"
      body[1]: ExpressionStatement[145,161]
        expression: CallExpression[145,160]
          callee: MemberExpression[145,153]
            object: Identifier[145,148] name="log"
            property: Identifier[149,153] name="push"
          arguments: Identifier[154,159] name="value"
      body[2]: ReturnStatement[163,176]
        argument: Identifier[170,175] name="value"
  body[3]: FunctionDeclaration[179,287]
    id: Identifier[188,195] name="nullish"
    params[0]: Identifier[196,201] name="value"
    params[1]: Identifier[203,208] name="other"
    body: BlockStatement[210,287]
      body[0]: ExpressionStatement[213,252]
        expression: AssignmentExpression[213,251] operator="="
          left: Identifier[213,218] name="value"
          right: LogicalExpression[221,251] operator="??"
            left: Identifier[221,226] name="value"
            right: LogicalExpression[231,250] operator="||"
              left: Identifier[231,236] name="other"
              right: Literal[240,250] value="fallback" raw="\"fallback\""
      body[1]: ExpressionStatement[254,270]
        expression: CallExpression[254,269]
          callee: MemberExpression[254,262]
            object: Identifier[254,257] name="log"
            property: Identifier[258,262] name="push"
          arguments: Identifier[263,268] name="value"
      body[2]: ReturnStatement[272,285]
        argument: Identifier[279,284] name="value"
  body[4]: FunctionDeclaration[288,458]
    id: Identifier[297,305] name="constant"
    body: BlockStatement[308,458]
      body[0]: VariableDeclaration[311,326] kind="const"
        declarations: VariableDeclarator[317,325]
          id: Identifier[317,321] name="kept"
          init: Literal[324,325] value=0 raw="0"
      body[1]: TryStatement[328,442]
        block: BlockStatement[332,402]
          body: ExpressionStatement[382,399]
            expression: AssignmentExpression[382,398] operator="="
              left: Identifier[382,386] name="kept"
              right: LogicalExpression[389,398] operator="||"
                left: Identifier[389,393] name="kept"
                right: Literal[397,398] value=1 raw="1"
        handler: CatchClause[403,442]
          param: Identifier[410,415] name="error"
          body: BlockStatement[417,442]
            body: ReturnStatement[421,439]
              argument: MemberExpression[428,438]
                object: Identifier[428,433] name="error"
                property: Identifier[434,438] name="name"
      body[2]: ReturnStatement[444,456]
        argument: Identifier[451,455] name="kept"
  body[5]: VariableDeclaration[459,547] kind="var"
    declarations: VariableDeclarator[463,546]
      id: Identifier[463,469] name="holder"
      init: ObjectExpression[472,546]
        properties[0]: Property[475,514] kind="set"
          key: Identifier[479,483] name="slot"
          value: FunctionExpression[483,514]
            params: Identifier[484,489] name="value"
            body: BlockStatement[491,514]
              body: ExpressionStatement[495,511]
                expression: CallExpression[495,510]
                  callee: MemberExpression[495,503]
                    object: Identifier[495,498] name="log"
                    property: Identifier[499,503] name="push"
                  arguments: Literal[504,509] value="set" raw="\"set\""
        properties[1]: Property[517,544] kind="get"
          key: Identifier[521,525] name="slot"
          value: FunctionExpression[525,544]
            body: BlockStatement[528,544]
              body: ReturnStatement[532,541]
                argument: Literal[539,540] value=1 raw="1"
  body[6]: ExpressionStatement[548,579]
    expression: AssignmentExpression[548,578] operator="="
      left: MemberExpression[548,559]
        object: Identifier[548,554] name="holder"
        property: Identifier[555,559] name="slot"
      right: LogicalExpression[562,578] operator="||"
        left: MemberExpression[562,573]
          object: Identifier[562,568] name="holder"
          property: Identifier[569,573] name="slot"
        right: Literal[577,578] value=2 raw="2"
  body[7]: ExpressionStatement[580,719]
    expression: CallExpression[580,718]
      callee: MemberExpression[580,591]
        object: Identifier[580,587] name="console"
        property: Identifier[588,591] name="log"
      arguments[0]: CallExpression[594,603]
        callee: Identifier[594,600] name="either"
        arguments: Literal[601,602] value=0 raw="0"
      arguments[1]: CallExpression[606,619]
        callee: Identifier[606,612] name="either"
        arguments: Literal[613,618] value="set" raw="\"set\""
      arguments[2]: CallExpression[622,640]
        callee: Identifier[622,626] name="both"
        arguments: ObjectExpression[627,639]
          properties: Property[629,637] kind="init"
            key: Identifier[629,634] name="inner"
            value: Literal[636,637] value=3 raw="3"
      arguments[3]: CallExpression[643,653]
        callee: Identifier[643,647] name="both"
        arguments: Literal[648,652] raw="null"
      arguments[4]: CallExpression[656,677]
        callee: Identifier[656,663] name="nullish"
        arguments[0]: Identifier[664,673] name="undefined"
        arguments[1]: Literal[675,676] value=0 raw="0"
      arguments[5]: CallExpression[680,697]
        callee: Identifier[680,687] name="nullish"
        arguments[0]: Literal[688,693] value=false raw="false"
        arguments[1]: Literal[695,696] value=1 raw="1"
      arguments[6]: CallExpression[700,710]
        callee: Identifier[700,708] name="constant"
      arguments[7]: Identifier[713,716] name="log"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function either(value) {
  value = value || { made: true };
  return value;
}
function both(value) {
  value = value && value.inner;
  log.push(value);
  return value;
}
function nullish(value, other) {
  value = value ?? (other || "fallback");
  log.push(value);
  return value;
}
function constant() {
  const kept = 0;
  try {
    kept = kept || 1;
  } catch (error) {
    return error.name;
  }
  return kept;
}
var holder =
  {
    set slot(value) {
      log.push("set");
    },
    get slot() {
      return 1;
    }
  };
holder.slot = holder.slot || 2;
console.log(
  either(0),
  either("set"),
  both({ inner: 3 }),
  both(null),
  nullish(undefined, 0),
  nullish(false, 1),
  constant(),
  log
);
```

## prints {"mode":"minify"}: code

```
var log=[];function either(value){value=value||{made:true};return value}function both(value){value=value&&value.inner;log.push(value);return value}function nullish(value,other){value=value??(other||"fallback");log.push(value);return value}function constant(){const kept=0;try{kept=kept||1}catch(error){return error.name}return kept}var holder={set slot(value){log.push("set")},get slot(){return 1}};holder.slot=holder.slot||2;console.log(either(0),either("set"),both({inner:3}),both(null),nullish(undefined,0),nullish(false,1),constant(),log);
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2021}: code

```
var log=[];function either(value){return value||{made:!0}}function both(value){return value&&=value.inner,log.push(value),value}function nullish(value,other){return value??=other||`fallback`,log.push(value),value}function constant(){const kept=0;try{kept=kept||1}catch(error){return error.name}return kept}var holder={set slot(value){log.push(`set`)},get slot(){return 1}};holder.slot=holder.slot||2,console.log(either(0),either(`set`),both({inner:3}),both(null),nullish(void 0,0),nullish(!1,1),constant(),log);
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2021}: code

```
var log=[];function either(e){return e||{made:!0}}function both(e){return e&&=e.inner,log.push(e),e}function nullish(e,l){return e??=l||`fallback`,log.push(e),e}function constant(){const e=0;try{e=e||1}catch(e){return e.name}return e}var holder={set slot(e){log.push(`set`)},get slot(){return 1}};holder.slot=holder.slot||2,console.log(either(0),either(`set`),both({inner:3}),both(null),nullish(void 0,0),nullish(!1,1),constant(),log);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function either(value){return value||{made:!0}}function both(value){return value=value&&value.inner,log.push(value),value}function nullish(value,other){return value=value??(other||"fallback"),log.push(value),value}function constant(){const kept=0;try{kept=kept||1}catch(error){return error.name}return kept}var holder={set slot(value){log.push("set")},get slot(){return 1}};holder.slot=holder.slot||2,console.log(either(0),either("set"),both({inner:3}),both(null),nullish(void 0,0),nullish(!1,1),constant(),log);
```

## prints {"mode":"copy"}: code

```
var log = [];
function either(value) {
	value = value || { made: true };
	return value;
}
function both(value) {
	value = value && value.inner;
	log.push(value);
	return value;
}
function nullish(value, other) {
	value = value ?? (other || "fallback");
	log.push(value);
	return value;
}
function constant() {
	const kept = 0;
	try {
		// eslint-disable-next-line no-const-assign
		kept = kept || 1;
	} catch (error) {
		return error.name;
	}
	return kept;
}
var holder = {
	set slot(value) {
		log.push("set");
	},
	get slot() {
		return 1;
	}
};
holder.slot = holder.slot || 2;
console.log(
	either(0),
	either("set"),
	both({ inner: 3 }),
	both(null),
	nullish(undefined, 0),
	nullish(false, 1),
	constant(),
	log
);

```
