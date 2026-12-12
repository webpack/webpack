## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,25] )[25,26] {[27,28] if[30,32] ([33,34] !/~[34,35] name[35,42] .[42,43] name[43,47] )[47,48] name[49,56] .[56,57] name[57,61] =[62,63] string[64,75|65,74]="anonymous" ;[75,76] if[78,80] ([81,82] name[82,89] .[89,90] name[90,94] ==/!=/===/!==[95,97] null[98,102] )[102,103] name[104,111] .[111,112] name[112,116] =[117,118] [[119,120] ][120,121] ;[121,122] if[124,126] ([127,128] name[128,135] .[135,136] name[136,140] )[140,141] name[142,149] .[149,150] name[150,154] =[155,156] string[157,161|158,160]="on" ;[161,162] return[164,170] name[171,178] ;[178,179] }[180,181] function[182,190] name[191,197] ([197,198] name[198,203] ,[203,204] name[205,208] )[208,209] {[210,211] return[213,219] name[220,225] .[225,226] name[226,231] ||[232,234] ([235,236] name[236,241] .[241,242] name[242,247] =[248,249] {[250,251] name[252,255] :[255,256] name[257,260] }[261,262] )[262,263] ;[263,264] }[265,266] var[267,270] name[271,278] =[279,280] {[281,282] name[284,289] :[289,290] num[291,292] ,[292,293] name[295,298] name[299,304] ([304,305] )[305,306] {[307,308] this[311,315] .[315,316] name[316,321] ++/--[321,323] ;[323,324] return[327,333] num[334,335] ;[335,336] }[338,339] ,[339,340] name[342,345] name[346,351] ([351,352] name[352,353] )[353,354] {[355,356] }[356,357] }[358,359] ;[359,360] function[361,369] name[370,378] ([378,379] )[379,380] {[381,382] if[384,386] ([387,388] !/~[388,389] name[389,396] .[396,397] name[397,402] )[402,403] name[404,411] .[411,412] name[412,417] =[418,419] num[420,421] ;[421,422] return[424,430] name[431,438] .[438,439] name[439,444] ;[444,445] }[446,447] var[448,451] name[452,457] =[458,459] {[460,461] }[461,462] ;[462,463] name[464,470] ([470,471] name[471,476] ,[476,477] num[478,479] )[479,480] ;[480,481] name[482,489] .[489,490] name[490,493] ([493,494] name[496,504] ([504,505] {[505,506] name[507,511] :[511,512] num[513,514] }[515,516] )[516,517] ,[517,518] name[520,528] ([528,529] {[529,530] name[531,535] :[535,536] string[537,540|538,539]="x" ,[540,541] name[542,546] :[546,547] [[548,549] num[549,550] ][550,551] }[552,553] )[553,554] ,[554,555] name[557,563] ([563,564] name[564,569] ,[569,570] num[571,572] )[572,573] ,[573,574] name[576,584] ([584,585] )[585,586] )[587,588] ;[588,589] end=590
```

## parses: tree

```
Program[0,590] sourceType="module"
  body[0]: FunctionDeclaration[0,181]
    id: Identifier[9,17] name="defaults"
    params: Identifier[18,25] name="options"
    body: BlockStatement[27,181]
      body[0]: IfStatement[30,76]
        test: UnaryExpression[34,47] prefix operator="!"
          argument: MemberExpression[35,47]
            object: Identifier[35,42] name="options"
            property: Identifier[43,47] name="name"
        consequent: ExpressionStatement[49,76]
          expression: AssignmentExpression[49,75] operator="="
            left: MemberExpression[49,61]
              object: Identifier[49,56] name="options"
              property: Identifier[57,61] name="name"
            right: Literal[64,75] value="anonymous" raw="\"anonymous\""
      body[1]: IfStatement[78,122]
        test: BinaryExpression[82,102] operator="=="
          left: MemberExpression[82,94]
            object: Identifier[82,89] name="options"
            property: Identifier[90,94] name="list"
          right: Literal[98,102] raw="null"
        consequent: ExpressionStatement[104,122]
          expression: AssignmentExpression[104,121] operator="="
            left: MemberExpression[104,116]
              object: Identifier[104,111] name="options"
              property: Identifier[112,116] name="list"
            right: ArrayExpression[119,121]
      body[2]: IfStatement[124,162]
        test: MemberExpression[128,140]
          object: Identifier[128,135] name="options"
          property: Identifier[136,140] name="flag"
        consequent: ExpressionStatement[142,162]
          expression: AssignmentExpression[142,161] operator="="
            left: MemberExpression[142,154]
              object: Identifier[142,149] name="options"
              property: Identifier[150,154] name="flag"
            right: Literal[157,161] value="on" raw="\"on\""
      body[3]: ReturnStatement[164,179]
        argument: Identifier[171,178] name="options"
  body[1]: FunctionDeclaration[182,266]
    id: Identifier[191,197] name="cached"
    params[0]: Identifier[198,203] name="cache"
    params[1]: Identifier[205,208] name="key"
    body: BlockStatement[210,266]
      body: ReturnStatement[213,264]
        argument: LogicalExpression[220,263] operator="||"
          left: MemberExpression[220,231]
            object: Identifier[220,225] name="cache"
            property: Identifier[226,231] name="store"
          right: AssignmentExpression[236,262] operator="="
            left: MemberExpression[236,247]
              object: Identifier[236,241] name="cache"
              property: Identifier[242,247] name="store"
            right: ObjectExpression[250,262]
              properties: Property[252,260] kind="init"
                key: Identifier[252,255] name="key"
                value: Identifier[257,260] name="key"
  body[2]: VariableDeclaration[267,360] kind="var"
    declarations: VariableDeclarator[271,359]
      id: Identifier[271,278] name="counter"
      init: ObjectExpression[281,359]
        properties[0]: Property[284,292] kind="init"
          key: Identifier[284,289] name="reads"
          value: Literal[291,292] value=0 raw="0"
        properties[1]: Property[295,339] kind="get"
          key: Identifier[299,304] name="value"
          value: FunctionExpression[304,339]
            body: BlockStatement[307,339]
              body[0]: ExpressionStatement[311,324]
                expression: UpdateExpression[311,323] operator="++"
                  argument: MemberExpression[311,321]
                    object: ThisExpression[311,315]
                    property: Identifier[316,321] name="reads"
              body[1]: ReturnStatement[327,336]
                argument: Literal[334,335] value=0 raw="0"
        properties[2]: Property[342,357] kind="set"
          key: Identifier[346,351] name="value"
          value: FunctionExpression[351,357]
            params: Identifier[352,353] name="v"
            body: BlockStatement[355,357]
  body[3]: FunctionDeclaration[361,447]
    id: Identifier[370,378] name="accessor"
    body: BlockStatement[381,447]
      body[0]: IfStatement[384,422]
        test: UnaryExpression[388,402] prefix operator="!"
          argument: MemberExpression[389,402]
            object: Identifier[389,396] name="counter"
            property: Identifier[397,402] name="value"
        consequent: ExpressionStatement[404,422]
          expression: AssignmentExpression[404,421] operator="="
            left: MemberExpression[404,417]
              object: Identifier[404,411] name="counter"
              property: Identifier[412,417] name="value"
            right: Literal[420,421] value=1 raw="1"
      body[1]: ReturnStatement[424,445]
        argument: MemberExpression[431,444]
          object: Identifier[431,438] name="counter"
          property: Identifier[439,444] name="reads"
  body[4]: VariableDeclaration[448,463] kind="var"
    declarations: VariableDeclarator[452,462]
      id: Identifier[452,457] name="cache"
      init: ObjectExpression[460,462]
  body[5]: ExpressionStatement[464,481]
    expression: CallExpression[464,480]
      callee: Identifier[464,470] name="cached"
      arguments[0]: Identifier[471,476] name="cache"
      arguments[1]: Literal[478,479] value=1 raw="1"
  body[6]: ExpressionStatement[482,589]
    expression: CallExpression[482,588]
      callee: MemberExpression[482,493]
        object: Identifier[482,489] name="console"
        property: Identifier[490,493] name="log"
      arguments[0]: CallExpression[496,517]
        callee: Identifier[496,504] name="defaults"
        arguments: ObjectExpression[505,516]
          properties: Property[507,514] kind="init"
            key: Identifier[507,511] name="flag"
            value: Literal[513,514] value=1 raw="1"
      arguments[1]: CallExpression[520,554]
        callee: Identifier[520,528] name="defaults"
        arguments: ObjectExpression[529,553]
          properties[0]: Property[531,540] kind="init"
            key: Identifier[531,535] name="name"
            value: Literal[537,540] value="x" raw="\"x\""
          properties[1]: Property[542,551] kind="init"
            key: Identifier[542,546] name="list"
            value: ArrayExpression[548,551]
              elements: Literal[549,550] value=1 raw="1"
      arguments[2]: CallExpression[557,573]
        callee: Identifier[557,563] name="cached"
        arguments[0]: Identifier[564,569] name="cache"
        arguments[1]: Literal[571,572] value=2 raw="2"
      arguments[3]: CallExpression[576,586]
        callee: Identifier[576,584] name="accessor"
```

## prints {"mode":"beautify"}: code

```
function defaults(options) {
  if (!options.name) options.name = "anonymous";
  if (options.list == null) options.list = [];
  if (options.flag) options.flag = "on";
  return options;
}
function cached(cache, key) {
  return cache.store || (cache.store = { key: key });
}
var counter =
  {
    reads: 0,
    get value() {
      this.reads++;
      return 0;
    },
    set value(v) {}
  };
function accessor() {
  if (!counter.value) counter.value = 1;
  return counter.reads;
}
var cache = {};
cached(cache, 1);
console.log(
  defaults({ flag: 1 }),
  defaults({ name: "x", list: [1] }),
  cached(cache, 2),
  accessor()
);
```

## prints {"mode":"minify"}: code

```
function defaults(options){if(!options.name)options.name="anonymous";if(options.list==null)options.list=[];if(options.flag)options.flag="on";return options}function cached(cache,key){return cache.store||(cache.store={key:key})}var counter={reads:0,get value(){this.reads++;return 0},set value(v){}};function accessor(){if(!counter.value)counter.value=1;return counter.reads}var cache={};cached(cache,1);console.log(defaults({flag:1}),defaults({name:"x",list:[1]}),cached(cache,2),accessor());
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2021}: code

```
function defaults(options){options.name||=`anonymous`;options.list??=[];options.flag&&=`on`;return options}function cached(cache,key){return cache.store||={key}}var counter={reads:0,get value(){return this.reads++,0},set value(v){}};function accessor(){return counter.value||(counter.value=1),counter.reads}var cache={};cached(cache,1),console.log(defaults({flag:1}),defaults({name:`x`,list:[1]}),cached(cache,2),accessor());
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2021}: code

```
function defaults(e){e.name||=`anonymous`;e.list??=[];e.flag&&=`on`;return e}function cached(e,o){return e.store||={key:o}}var counter={reads:0,get value(){return this.reads++,0},set value(e){}};function accessor(){return counter.value||(counter.value=1),counter.reads}var cache={};cached(cache,1),console.log(defaults({flag:1}),defaults({name:`x`,list:[1]}),cached(cache,2),accessor());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function defaults(options){options.name||(options.name="anonymous");if(options.list==null)options.list=[];if(options.flag)options.flag="on";return options}function cached(cache,key){return cache.store||(cache.store={key:key})}var counter={reads:0,get value(){return this.reads++,0},set value(v){}};function accessor(){return counter.value||(counter.value=1),counter.reads}var cache={};cached(cache,1),console.log(defaults({flag:1}),defaults({name:"x",list:[1]}),cached(cache,2),accessor());
```

## prints {"mode":"copy"}: code

```
function defaults(options) {
	if (!options.name) options.name = "anonymous";
	if (options.list == null) options.list = [];
	if (options.flag) options.flag = "on";
	return options;
}
function cached(cache, key) {
	return cache.store || (cache.store = { key: key });
}
var counter = {
	reads: 0,
	get value() {
		this.reads++;
		return 0;
	},
	set value(v) {}
};
function accessor() {
	if (!counter.value) counter.value = 1;
	return counter.reads;
}
var cache = {};
cached(cache, 1);
console.log(
	defaults({ flag: 1 }),
	defaults({ name: "x", list: [1] }),
	cached(cache, 2),
	accessor()
);

```
