## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,22] ,[22,23] name[24,31] )[31,32] {[33,34] for[36,39] ([40,41] const[41,46] name[47,50] name[51,53] name[54,60] )[60,61] {[62,63] if[66,68] ([69,70] name[70,76] ([76,77] name[77,80] )[80,81] )[81,82] name[83,90] .[90,91] name[91,94] ([94,95] string[95,102|96,101]="match" ,[102,103] name[104,107] )[107,108] ;[108,109] }[111,112] function[114,122] name[123,129] ([129,130] name[130,134] )[134,135] {[136,137] return[140,146] name[147,154] .[154,155] name[155,162] &&[163,165] name[166,173] .[173,174] name[174,178] [[178,179] name[179,183] ][183,184] ==/!=/===/!==[185,188] name[189,198] ;[198,199] }[201,202] }[203,204] function[206,214] name[215,225] ([225,226] name[226,232] )[232,233] {[234,235] for[237,240] ([241,242] const[242,247] name[248,251] name[252,254] name[255,261] )[261,262] {[263,264] if[267,269] ([270,271] name[271,277] ([277,278] name[278,281] )[281,282] )[282,283] name[284,291] .[291,292] name[292,295] ([295,296] string[296,306|297,305]="original" ,[306,307] name[308,311] )[311,312] ;[312,313] }[315,316] function[318,326] name[327,333] ([333,334] name[334,338] )[338,339] {[340,341] return[344,350] ++/--[351,353] name[353,357] </>/<=/>=[358,359] num[360,361] ;[361,362] }[364,365] }[366,367] function[369,377] name[378,389] ([389,390] )[390,391] {[392,393] for[395,398] ([399,400] name[400,403] name[404,409] =[410,411] num[412,413] ;[413,414] name[415,420] </>/<=/>=[421,422] num[423,424] ;[424,425] name[426,431] ++/--[431,433] )[433,434] {[435,436] if[439,441] ([442,443] name[443,449] ([449,450] name[450,457] .[457,458] name[458,461] ([461,462] name[462,467] )[467,468] )[468,469] )[469,470] name[471,478] .[478,479] name[479,482] ([482,483] string[483,491|484,490]="effect" )[491,492] ;[492,493] }[495,496] function[498,506] name[507,513] ([513,514] name[514,519] )[519,520] {[521,522] return[525,531] name[532,537] ==/!=/===/!==[538,541] name[542,551] ;[551,552] }[554,555] }[556,557] name[559,565] ([565,566] [[566,567] string[567,570|568,569]="a" ,[570,571] string[572,575|573,574]="b" ][575,576] ,[576,577] {[578,579] name[580,587] :[587,588] true[589,593] ,[593,594] name[595,599] :[599,600] {[601,602] name[603,604] :[604,605] num[606,607] }[608,609] }[610,611] )[611,612] ;[612,613] name[614,620] ([620,621] [[621,622] string[622,625|623,624]="a" ,[625,626] string[627,630|628,629]="b" ][630,631] ,[631,632] {[633,634] name[635,642] :[642,643] false[644,649] ,[649,650] name[651,654] name[655,659] ([659,660] )[660,661] {[662,663] throw[664,669] name[670,675] ([675,676] )[676,677] ;[677,678] }[679,680] }[681,682] )[682,683] ;[683,684] name[685,695] ([695,696] [[696,697] num[697,698] ,[698,699] num[700,701] ][701,702] )[702,703] ;[703,704] name[705,716] ([716,717] )[717,718] ;[718,719] end=720
```

## parses: tree

```
Program[0,720] sourceType="module"
  body[0]: FunctionDeclaration[0,204]
    id: Identifier[9,15] name="select"
    params[0]: Identifier[16,22] name="values"
    params[1]: Identifier[24,31] name="allowed"
    body: BlockStatement[33,204]
      body[0]: ForOfStatement[36,112]
        left: VariableDeclaration[41,50] kind="const"
          declarations: VariableDeclarator[47,50]
            id: Identifier[47,50] name="key"
        right: Identifier[54,60] name="values"
        body: BlockStatement[62,112]
          body: IfStatement[66,109]
            test: CallExpression[70,81]
              callee: Identifier[70,76] name="accept"
              arguments: Identifier[77,80] name="key"
            consequent: ExpressionStatement[83,109]
              expression: CallExpression[83,108]
                callee: MemberExpression[83,94]
                  object: Identifier[83,90] name="console"
                  property: Identifier[91,94] name="log"
                arguments[0]: Literal[95,102] value="match" raw="\"match\""
                arguments[1]: Identifier[104,107] name="key"
      body[1]: FunctionDeclaration[114,202]
        id: Identifier[123,129] name="accept"
        params: Identifier[130,134] name="name"
        body: BlockStatement[136,202]
          body: ReturnStatement[140,199]
            argument: LogicalExpression[147,198] operator="&&"
              left: MemberExpression[147,162]
                object: Identifier[147,154] name="allowed"
                property: Identifier[155,162] name="enabled"
              right: BinaryExpression[166,198] operator="!=="
                left: MemberExpression[166,184] computed
                  object: MemberExpression[166,178]
                    object: Identifier[166,173] name="allowed"
                    property: Identifier[174,178] name="keys"
                  property: Identifier[179,183] name="name"
                right: Identifier[189,198] name="undefined"
  body[1]: FunctionDeclaration[206,367]
    id: Identifier[215,225] name="skipWrites"
    params: Identifier[226,232] name="values"
    body: BlockStatement[234,367]
      body[0]: ForOfStatement[237,316]
        left: VariableDeclaration[242,251] kind="const"
          declarations: VariableDeclarator[248,251]
            id: Identifier[248,251] name="key"
        right: Identifier[255,261] name="values"
        body: BlockStatement[263,316]
          body: IfStatement[267,313]
            test: CallExpression[271,282]
              callee: Identifier[271,277] name="update"
              arguments: Identifier[278,281] name="key"
            consequent: ExpressionStatement[284,313]
              expression: CallExpression[284,312]
                callee: MemberExpression[284,295]
                  object: Identifier[284,291] name="console"
                  property: Identifier[292,295] name="log"
                arguments[0]: Literal[296,306] value="original" raw="\"original\""
                arguments[1]: Identifier[308,311] name="key"
      body[1]: FunctionDeclaration[318,365]
        id: Identifier[327,333] name="update"
        params: Identifier[334,338] name="name"
        body: BlockStatement[340,365]
          body: ReturnStatement[344,362]
            argument: BinaryExpression[351,361] operator=">"
              left: UpdateExpression[351,357] prefix operator="++"
                argument: Identifier[353,357] name="name"
              right: Literal[360,361] value=1 raw="1"
  body[2]: FunctionDeclaration[369,557]
    id: Identifier[378,389] name="skipEffects"
    body: BlockStatement[392,557]
      body[0]: ForStatement[395,496]
        init: VariableDeclaration[400,413] kind="let"
          declarations: VariableDeclarator[404,413]
            id: Identifier[404,409] name="index"
            init: Literal[412,413] value=0 raw="0"
        test: BinaryExpression[415,424] operator="<"
          left: Identifier[415,420] name="index"
          right: Literal[423,424] value=2 raw="2"
        update: UpdateExpression[426,433] operator="++"
          argument: Identifier[426,431] name="index"
        body: BlockStatement[435,496]
          body: IfStatement[439,493]
            test: CallExpression[443,469]
              callee: Identifier[443,449] name="accept"
              arguments: CallExpression[450,468]
                callee: MemberExpression[450,461]
                  object: Identifier[450,457] name="console"
                  property: Identifier[458,461] name="log"
                arguments: Identifier[462,467] name="index"
            consequent: ExpressionStatement[471,493]
              expression: CallExpression[471,492]
                callee: MemberExpression[471,482]
                  object: Identifier[471,478] name="console"
                  property: Identifier[479,482] name="log"
                arguments: Literal[483,491] value="effect" raw="\"effect\""
      body[1]: FunctionDeclaration[498,555]
        id: Identifier[507,513] name="accept"
        params: Identifier[514,519] name="value"
        body: BlockStatement[521,555]
          body: ReturnStatement[525,552]
            argument: BinaryExpression[532,551] operator="==="
              left: Identifier[532,537] name="value"
              right: Identifier[542,551] name="undefined"
  body[3]: ExpressionStatement[559,613]
    expression: CallExpression[559,612]
      callee: Identifier[559,565] name="select"
      arguments[0]: ArrayExpression[566,576]
        elements[0]: Literal[567,570] value="a" raw="\"a\""
        elements[1]: Literal[572,575] value="b" raw="\"b\""
      arguments[1]: ObjectExpression[578,611]
        properties[0]: Property[580,593] kind="init"
          key: Identifier[580,587] name="enabled"
          value: Literal[589,593] value=true raw="true"
        properties[1]: Property[595,609] kind="init"
          key: Identifier[595,599] name="keys"
          value: ObjectExpression[601,609]
            properties: Property[603,607] kind="init"
              key: Identifier[603,604] name="b"
              value: Literal[606,607] value=1 raw="1"
  body[4]: ExpressionStatement[614,684]
    expression: CallExpression[614,683]
      callee: Identifier[614,620] name="select"
      arguments[0]: ArrayExpression[621,631]
        elements[0]: Literal[622,625] value="a" raw="\"a\""
        elements[1]: Literal[627,630] value="b" raw="\"b\""
      arguments[1]: ObjectExpression[633,682]
        properties[0]: Property[635,649] kind="init"
          key: Identifier[635,642] name="enabled"
          value: Literal[644,649] value=false raw="false"
        properties[1]: Property[651,680] kind="get"
          key: Identifier[655,659] name="keys"
          value: FunctionExpression[659,680]
            body: BlockStatement[662,680]
              body: ThrowStatement[664,678]
                argument: CallExpression[670,677]
                  callee: Identifier[670,675] name="Error"
  body[5]: ExpressionStatement[685,704]
    expression: CallExpression[685,703]
      callee: Identifier[685,695] name="skipWrites"
      arguments: ArrayExpression[696,702]
        elements[0]: Literal[697,698] value=0 raw="0"
        elements[1]: Literal[700,701] value=1 raw="1"
  body[6]: ExpressionStatement[705,719]
    expression: CallExpression[705,718]
      callee: Identifier[705,716] name="skipEffects"
```

## prints {"mode":"beautify"}: code

```
function select(values, allowed) {
  for (const key of values) {
    if (accept(key)) console.log("match", key);
  }
  function accept(name) {
    return allowed.enabled && allowed.keys[name] !== undefined;
  }
}
function skipWrites(values) {
  for (const key of values) {
    if (update(key)) console.log("original", key);
  }
  function update(name) {
    return ++name > 1;
  }
}
function skipEffects() {
  for (let index = 0; index < 2; index++) {
    if (accept(console.log(index))) console.log("effect");
  }
  function accept(value) {
    return value === undefined;
  }
}
select(["a", "b"], { enabled: true, keys: { b: 1 } });
select(
  ["a", "b"],
  {
    enabled: false,
    get keys() {
      throw Error();
    }
  }
);
skipWrites([0, 1]);
skipEffects();
```

## prints {"mode":"minify"}: code

```
function select(values,allowed){for(const key of values){if(accept(key))console.log("match",key)}function accept(name){return allowed.enabled&&allowed.keys[name]!==undefined}}function skipWrites(values){for(const key of values){if(update(key))console.log("original",key)}function update(name){return++name>1}}function skipEffects(){for(let index=0;index<2;index++){if(accept(console.log(index)))console.log("effect")}function accept(value){return value===undefined}}select(["a","b"],{enabled:true,keys:{b:1}});select(["a","b"],{enabled:false,get keys(){throw Error()}});skipWrites([0,1]);skipEffects();
```

## prints {"mode":"minify","compress":{"passes":2},"module":true,"mangle":false}: code

```
function select(values,allowed){for(let key of values)accept(key)&&console.log("match",key);function accept(name){return allowed.enabled&&allowed.keys[name]!==void 0}}select(["a","b"],{enabled:!0,keys:{b:1}}),select(["a","b"],{enabled:!1,get keys(){throw Error()}}),function(values){for(let key of values)update(key)&&console.log("original",key);function update(name){return++name>1}}([0,1]),function(){for(let index=0;index<2;index++)accept(console.log(index))&&console.log("effect");function accept(value){return value===void 0}}();
```

## prints {"mode":"copy"}: code

```
function select(values, allowed) {
	for (const key of values) {
		if (accept(key)) console.log("match", key);
	}
	function accept(name) {
		return allowed.enabled && allowed.keys[name] !== undefined;
	}
}

function skipWrites(values) {
	for (const key of values) {
		if (update(key)) console.log("original", key);
	}
	function update(name) {
		return ++name > 1;
	}
}

function skipEffects() {
	for (let index = 0; index < 2; index++) {
		if (accept(console.log(index))) console.log("effect");
	}
	function accept(value) {
		return value === undefined;
	}
}

select(["a", "b"], { enabled: true, keys: { b: 1 } });
select(["a", "b"], { enabled: false, get keys() { throw Error(); } });
skipWrites([0, 1]);
skipEffects();

```
