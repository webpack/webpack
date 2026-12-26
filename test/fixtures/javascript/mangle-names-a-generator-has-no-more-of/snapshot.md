## tokenizes: tokens

```
comment[0,67|2,67|0,2]// name[68,69] =[70,71] num[72,73] ;[73,74] class[75,80] name[81,88] {[89,90] privateId[92,94|93,94]="z" =[95,96] num[97,98] ;[98,99] privateId[101,107|102,107]="count" =[108,109] num[110,111] ;[111,112] name[114,118] ([118,119] )[119,120] {[121,122] return[125,131] name[132,136] ([136,137] string[137,146|138,145]="this.#z" )[146,147] +/-[148,149] this[150,154] .[154,155] privateId[155,161|156,161]="count" ;[161,162] }[164,165] }[166,167] class[168,173] name[174,179] {[180,181] privateId[183,187|184,187]="own" =[188,189] num[190,191] ;[191,192] name[194,198] ([198,199] )[199,200] {[201,202] return[205,211] this[212,216] .[216,217] privateId[217,221|218,221]="own" ;[221,222] }[224,225] }[226,227] function[228,236] name[237,240] ([240,241] name[241,245] )[245,246] {[247,248] name[250,255] :[255,256] for[257,260] ([261,262] ;[262,263] ;[263,264] )[264,265] {[266,267] for[270,273] ([274,275] ;[275,276] ;[276,277] )[277,278] {[279,280] if[284,286] ([287,288] name[288,292] .[292,293] name[293,298] )[298,299] break[300,305] name[306,311] ;[311,312] }[315,316] }[318,319] try[321,324] {[325,326] throw[329,334] name[335,336] ;[336,337] }[339,340] catch[341,346] ([347,348] name[348,353] )[353,354] {[355,356] var[359,362] name[363,368] =[369,370] num[371,372] ;[372,373] name[376,377] _=[378,380] name[381,386] ;[386,387] }[389,390] return[392,398] [[399,400] name[400,404] .[404,405] name[405,410] ,[410,411] name[412,416] .[416,417] name[417,421] ,[421,422] name[423,424] ][424,425] ;[425,426] }[427,428] name[429,436] .[436,437] name[437,440] ([440,441] new[441,444] name[445,452] ([452,453] )[453,454] .[454,455] name[455,459] ([459,460] )[460,461] ,[461,462] new[463,466] name[467,472] ([472,473] )[473,474] .[474,475] name[475,479] ([479,480] )[480,481] ,[481,482] name[483,486] ([486,487] {[487,488] name[489,494] :[494,495] num[496,497] ,[497,498] name[499,503] :[503,504] num[505,506] }[507,508] )[508,509] .[509,510] name[510,514] ([514,515] )[515,516] )[516,517] ;[517,518] end=519
```

## parses: tree

```
Program[0,519] sourceType="module"
  body[0]: ExpressionStatement[68,74]
    expression: AssignmentExpression[68,73] operator="="
      left: Identifier[68,69] name="z"
      right: Literal[72,73] value=1 raw="1"
  body[1]: ClassDeclaration[75,167]
    id: Identifier[81,88] name="Counter"
    body: ClassBody[89,167]
      body[0]: PropertyDefinition[92,99]
        key: PrivateIdentifier[92,94] name="z"
        value: Literal[97,98] value=1 raw="1"
      body[1]: PropertyDefinition[101,112]
        key: PrivateIdentifier[101,107] name="count"
        value: Literal[110,111] value=2 raw="2"
      body[2]: MethodDefinition[114,165] kind="method"
        key: Identifier[114,118] name="read"
        value: FunctionExpression[118,165]
          body: BlockStatement[121,165]
            body: ReturnStatement[125,162]
              argument: BinaryExpression[132,161] operator="+"
                left: CallExpression[132,147]
                  callee: Identifier[132,136] name="eval"
                  arguments: Literal[137,146] value="this.#z" raw="\"this.#z\""
                right: MemberExpression[150,161]
                  object: ThisExpression[150,154]
                  property: PrivateIdentifier[155,161] name="count"
  body[2]: ClassDeclaration[168,227]
    id: Identifier[174,179] name="Plain"
    body: ClassBody[180,227]
      body[0]: PropertyDefinition[183,192]
        key: PrivateIdentifier[183,187] name="own"
        value: Literal[190,191] value=5 raw="5"
      body[1]: MethodDefinition[194,225] kind="method"
        key: Identifier[194,198] name="read"
        value: FunctionExpression[198,225]
          body: BlockStatement[201,225]
            body: ReturnStatement[205,222]
              argument: MemberExpression[212,221]
                object: ThisExpression[212,216]
                property: PrivateIdentifier[217,221] name="own"
  body[3]: FunctionDeclaration[228,428]
    id: Identifier[237,240] name="run"
    params: Identifier[241,245] name="held"
    body: BlockStatement[247,428]
      body[0]: LabeledStatement[250,319]
        label: Identifier[250,255] name="outer"
        body: ForStatement[257,319]
          body: BlockStatement[266,319]
            body: ForStatement[270,316]
              body: BlockStatement[279,316]
                body: IfStatement[284,312]
                  test: MemberExpression[288,298]
                    object: Identifier[288,292] name="held"
                    property: Identifier[293,298] name="value"
                  consequent: BreakStatement[300,312]
                    label: Identifier[306,311] name="outer"
      body[1]: TryStatement[321,390]
        block: BlockStatement[325,340]
          body: ThrowStatement[329,337]
            argument: Identifier[335,336] name="z"
        handler: CatchClause[341,390]
          param: Identifier[348,353] name="error"
          body: BlockStatement[355,390]
            body[0]: VariableDeclaration[359,373] kind="var"
              declarations: VariableDeclarator[363,372]
                id: Identifier[363,368] name="error"
                init: Literal[371,372] value=2 raw="2"
            body[1]: ExpressionStatement[376,387]
              expression: AssignmentExpression[376,386] operator="+="
                left: Identifier[376,377] name="z"
                right: Identifier[381,386] name="error"
      body[2]: ReturnStatement[392,426]
        argument: ArrayExpression[399,425]
          elements[0]: MemberExpression[400,410]
            object: Identifier[400,404] name="held"
            property: Identifier[405,410] name="value"
          elements[1]: MemberExpression[412,421]
            object: Identifier[412,416] name="held"
            property: Identifier[417,421] name="zone"
          elements[2]: Identifier[423,424] name="z"
  body[4]: ExpressionStatement[429,518]
    expression: CallExpression[429,517]
      callee: MemberExpression[429,440]
        object: Identifier[429,436] name="console"
        property: Identifier[437,440] name="log"
      arguments[0]: CallExpression[441,461]
        callee: MemberExpression[441,459]
          object: NewExpression[441,454]
            callee: Identifier[445,452] name="Counter"
          property: Identifier[455,459] name="read"
      arguments[1]: CallExpression[463,481]
        callee: MemberExpression[463,479]
          object: NewExpression[463,474]
            callee: Identifier[467,472] name="Plain"
          property: Identifier[475,479] name="read"
      arguments[2]: CallExpression[483,516]
        callee: MemberExpression[483,514]
          object: CallExpression[483,509]
            callee: Identifier[483,486] name="run"
            arguments: ObjectExpression[487,508]
              properties[0]: Property[489,497] kind="init"
                key: Identifier[489,494] name="value"
                value: Literal[496,497] value=3 raw="3"
              properties[1]: Property[499,506] kind="init"
                key: Identifier[499,503] name="zone"
                value: Literal[505,506] value=4 raw="4"
          property: Identifier[510,514] name="join"
```

## prints {"mode":"beautify"}: code

```
z = 1;
class Counter {
  #z=1;
  #count=2;
  read() {
    return eval("this.#z") + this.#count;
  }
}
class Plain {
  #own=5;
  read() {
    return this.#own;
  }
}
function run(held) {
  outer: for (;;) {
    for (;;) {
      if (held.value) break outer;
    }
  }
  try {
    throw z;
  } catch (error) {
    var error = 2;
    z += error;
  }
  return [held.value, held.zone, z];
}
console.log(
  (new Counter()).read(),
  (new Plain()).read(),
  run({ value: 3, zone: 4 }).join()
);
```

## prints {"mode":"minify"}: code

```
z=1;class Counter{#z=1;#count=2;read(){return eval("this.#z")+this.#count}}class Plain{#own=5;read(){return this.#own}}function run(held){outer:for(;;){for(;;){if(held.value)break outer}}try{throw z}catch(error){var error=2;z+=error}return[held.value,held.zone,z]}console.log((new Counter).read(),(new Plain).read(),run({value:3,zone:4}).join());
```

## prints {"mode":"minify","sourceType":"script","compress":false,"mangle":{"nthIdentifier":{"fixture":"oneName"}}}: code

```
z=1;class Counter{#z=1;#count=2;read(){return eval("this.#z")+this.#count}}class Plain{#own=5;read(){return this.#own}}function run(held){z:for(;;){for(;;){if(held.value)break z}}try{throw z}catch(error){var error=2;z+=error}return[held.value,held.zone,z]}console.log((new Counter).read(),(new Plain).read(),run({value:3,zone:4}).join());
```

## prints {"mode":"minify","sourceType":"script","compress":false,"mangle":{"nthIdentifier":{"fixture":"reservedWord"}}}: code

```
z=1;class Counter{#z=1;#count=2;read(){return eval("this.#z")+this.#count}}class Plain{#if=5;read(){return this.#if}}function run(held){outer:for(;;){for(;;){if(held.value)break outer}}try{throw z}catch(error){var error=2;z+=error}return[held.value,held.zone,z]}console.log((new Counter).read(),(new Plain).read(),run({value:3,zone:4}).join());
```

## prints {"mode":"minify","sourceType":"script","compress":false,"mangle":{"nthIdentifier":{"fixture":"threeNames"}}}: code

```
z=1;class Counter{#z=1;#count=2;read(){return eval("this.#z")+this.#count}}class Plain{#a=5;read(){return this.#a}}function run(a){z:for(;;){for(;;){if(a.value)break z}}try{throw z}catch(b){var b=2;z+=b}return[a.value,a.zone,z]}console.log((new Counter).read(),(new Plain).read(),run({value:3,zone:4}).join());
```

## prints {"mode":"minify","sourceType":"script","compress":false,"mangle":{"properties":{"nthIdentifier":{"fixture":"oneName"},"reserved":["z"],"regex":{"regexp":"^zone$"}}}}: code

```
z=1;class Counter{#z=1;#count=2;read(){return eval("this.#z")+this.#count}}class Plain{#r=5;read(){return this.#r}}function run(r){r:for(;;){for(;;){if(r.value)break r}}try{throw z}catch(e){var e=2;z+=e}return[r.value,r.zone,z]}console.log((new Counter).read(),(new Plain).read(),run({value:3,zone:4}).join());
```

## prints {"mode":"copy"}: code

```
// A generator giving one name leaves the rest as they are written.
z = 1;
class Counter {
	#z = 1;
	#count = 2;
	read() {
		return eval("this.#z") + this.#count;
	}
}
class Plain {
	#own = 5;
	read() {
		return this.#own;
	}
}
function run(held) {
	outer: for (;;) {
		for (;;) {
			if (held.value) break outer;
		}
	}
	try {
		throw z;
	} catch (error) {
		var error = 2;
		z += error;
	}
	return [held.value, held.zone, z];
}
console.log(new Counter().read(), new Plain().read(), run({ value: 3, zone: 4 }).join());

```
