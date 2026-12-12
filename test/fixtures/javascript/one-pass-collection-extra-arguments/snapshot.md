## tokenizes: tokens

```
comment[0,76|2,76|0,2]// comment[77,123|79,123|77,79]// var[124,127] name[128,131] =[132,133] [[134,135] ][135,136] ;[136,137] new[138,141] name[142,145] ([145,146] void[146,150] name[151,154] .[154,155] name[155,159] ([159,160] string[160,171|161,170]="set first" )[171,172] ,[172,173] name[174,177] .[177,178] name[178,182] ([182,183] string[183,194|184,193]="set extra" )[194,195] )[195,196] ;[196,197] new[198,201] name[202,205] ([205,206] null[206,210] ,[210,211] name[212,215] .[215,216] name[216,220] ([220,221] string[221,232|222,231]="map extra" )[232,233] )[233,234] ;[234,235] new[236,239] name[240,247] ([247,248] name[248,257] ,[257,258] name[259,262] .[262,263] name[263,267] ([267,268] string[268,284|269,283]="weak map extra" )[284,285] )[285,286] ;[286,287] new[288,291] name[292,299] ([299,300] void[300,304] num[305,306] ,[306,307] name[308,311] .[311,312] name[312,316] ([316,317] string[317,333|318,332]="weak set extra" )[333,334] )[334,335] ;[335,336] comment[337,400|339,400|337,339]// try[401,404] {[405,406] new[408,411] name[412,415] ([415,416] name[416,419] .[419,420] name[420,424] ([424,425] string[425,435|426,434]="iterated" )[435,436] )[436,437] ;[437,438] }[439,440] catch[441,446] ([447,448] name[448,453] )[453,454] {[455,456] name[458,461] .[461,462] name[462,466] ([466,467] name[467,472] .[472,473] name[473,477] )[477,478] ;[478,479] }[480,481] new[482,485] name[486,489] ([489,490] null[490,494] ,[494,495] ...[496,499] [[499,500] name[500,503] .[503,504] name[504,508] ([508,509] string[509,517|510,516]="spread" )[517,518] ][518,519] )[519,520] ;[520,521] var[522,525] name[526,530] =[531,532] new[533,536] name[537,540] ([540,541] void[541,545] name[546,549] .[549,550] name[550,554] ([554,555] string[555,561|556,560]="kept" )[561,562] ,[562,563] name[564,567] .[567,568] name[568,572] ([572,573] string[573,585|574,584]="kept extra" )[585,586] )[586,587] ;[587,588] name[589,596] .[596,597] name[597,600] ([600,601] name[601,604] ,[604,605] name[606,610] .[610,611] name[611,615] )[615,616] ;[616,617] end=618
```

## parses: tree

```
Program[0,618] sourceType="module"
  body[0]: VariableDeclaration[124,137] kind="var"
    declarations: VariableDeclarator[128,136]
      id: Identifier[128,131] name="log"
      init: ArrayExpression[134,136]
  body[1]: ExpressionStatement[138,197]
    expression: NewExpression[138,196]
      callee: Identifier[142,145] name="Set"
      arguments[0]: UnaryExpression[146,172] prefix operator="void"
        argument: CallExpression[151,172]
          callee: MemberExpression[151,159]
            object: Identifier[151,154] name="log"
            property: Identifier[155,159] name="push"
          arguments: Literal[160,171] value="set first" raw="\"set first\""
      arguments[1]: CallExpression[174,195]
        callee: MemberExpression[174,182]
          object: Identifier[174,177] name="log"
          property: Identifier[178,182] name="push"
        arguments: Literal[183,194] value="set extra" raw="\"set extra\""
  body[2]: ExpressionStatement[198,235]
    expression: NewExpression[198,234]
      callee: Identifier[202,205] name="Map"
      arguments[0]: Literal[206,210] raw="null"
      arguments[1]: CallExpression[212,233]
        callee: MemberExpression[212,220]
          object: Identifier[212,215] name="log"
          property: Identifier[216,220] name="push"
        arguments: Literal[221,232] value="map extra" raw="\"map extra\""
  body[3]: ExpressionStatement[236,287]
    expression: NewExpression[236,286]
      callee: Identifier[240,247] name="WeakMap"
      arguments[0]: Identifier[248,257] name="undefined"
      arguments[1]: CallExpression[259,285]
        callee: MemberExpression[259,267]
          object: Identifier[259,262] name="log"
          property: Identifier[263,267] name="push"
        arguments: Literal[268,284] value="weak map extra" raw="\"weak map extra\""
  body[4]: ExpressionStatement[288,336]
    expression: NewExpression[288,335]
      callee: Identifier[292,299] name="WeakSet"
      arguments[0]: UnaryExpression[300,306] prefix operator="void"
        argument: Literal[305,306] value=0 raw="0"
      arguments[1]: CallExpression[308,334]
        callee: MemberExpression[308,316]
          object: Identifier[308,311] name="log"
          property: Identifier[312,316] name="push"
        arguments: Literal[317,333] value="weak set extra" raw="\"weak set extra\""
  body[5]: TryStatement[401,481]
    block: BlockStatement[405,440]
      body: ExpressionStatement[408,438]
        expression: NewExpression[408,437]
          callee: Identifier[412,415] name="Set"
          arguments: CallExpression[416,436]
            callee: MemberExpression[416,424]
              object: Identifier[416,419] name="log"
              property: Identifier[420,424] name="push"
            arguments: Literal[425,435] value="iterated" raw="\"iterated\""
    handler: CatchClause[441,481]
      param: Identifier[448,453] name="error"
      body: BlockStatement[455,481]
        body: ExpressionStatement[458,479]
          expression: CallExpression[458,478]
            callee: MemberExpression[458,466]
              object: Identifier[458,461] name="log"
              property: Identifier[462,466] name="push"
            arguments: MemberExpression[467,477]
              object: Identifier[467,472] name="error"
              property: Identifier[473,477] name="name"
  body[6]: ExpressionStatement[482,521]
    expression: NewExpression[482,520]
      callee: Identifier[486,489] name="Set"
      arguments[0]: Literal[490,494] raw="null"
      arguments[1]: SpreadElement[496,519]
        argument: ArrayExpression[499,519]
          elements: CallExpression[500,518]
            callee: MemberExpression[500,508]
              object: Identifier[500,503] name="log"
              property: Identifier[504,508] name="push"
            arguments: Literal[509,517] value="spread" raw="\"spread\""
  body[7]: VariableDeclaration[522,588] kind="var"
    declarations: VariableDeclarator[526,587]
      id: Identifier[526,530] name="kept"
      init: NewExpression[533,587]
        callee: Identifier[537,540] name="Map"
        arguments[0]: UnaryExpression[541,562] prefix operator="void"
          argument: CallExpression[546,562]
            callee: MemberExpression[546,554]
              object: Identifier[546,549] name="log"
              property: Identifier[550,554] name="push"
            arguments: Literal[555,561] value="kept" raw="\"kept\""
        arguments[1]: CallExpression[564,586]
          callee: MemberExpression[564,572]
            object: Identifier[564,567] name="log"
            property: Identifier[568,572] name="push"
          arguments: Literal[573,585] value="kept extra" raw="\"kept extra\""
  body[8]: ExpressionStatement[589,617]
    expression: CallExpression[589,616]
      callee: MemberExpression[589,600]
        object: Identifier[589,596] name="console"
        property: Identifier[597,600] name="log"
      arguments[0]: Identifier[601,604] name="log"
      arguments[1]: MemberExpression[606,615]
        object: Identifier[606,610] name="kept"
        property: Identifier[611,615] name="size"
```

## prints {"mode":"beautify"}: code

```
var log = [];
new Set(void log.push("set first"), log.push("set extra"));
new Map(null, log.push("map extra"));
new WeakMap(undefined, log.push("weak map extra"));
new WeakSet(void 0, log.push("weak set extra"));
try {
  new Set(log.push("iterated"));
} catch (error) {
  log.push(error.name);
}
new Set(null, ...[log.push("spread")]);
var kept = new Map(void log.push("kept"), log.push("kept extra"));
console.log(log, kept.size);
```

## prints {"mode":"minify"}: code

```
var log=[];new Set(void log.push("set first"),log.push("set extra"));new Map(null,log.push("map extra"));new WeakMap(undefined,log.push("weak map extra"));new WeakSet(void 0,log.push("weak set extra"));try{new Set(log.push("iterated"))}catch(error){log.push(error.name)}new Set(null,...[log.push("spread")]);var kept=new Map(void log.push("kept"),log.push("kept extra"));console.log(log,kept.size);
```

## prints {"mode":"minify","ecma":2015,"compress":{},"mangle":false}: code

```
var log=[];log.push(`set first`),log.push(`set extra`),log.push(`map extra`),log.push(`weak map extra`),log.push(`weak set extra`);try{new Set(log.push(`iterated`))}catch(error){log.push(error.name)}new Set(null,log.push(`spread`));var kept=new Map(void log.push(`kept`),log.push(`kept extra`));console.log(log,kept.size);
```

## prints {"mode":"minify","ecma":2015,"compress":{"toplevel":true,"passes":2},"mangle":true}: code

```
var log=[];log.push(`set first`),log.push(`set extra`),log.push(`map extra`),log.push(`weak map extra`),log.push(`weak set extra`);try{new Set(log.push(`iterated`))}catch(e){log.push(e.name)}new Set(null,log.push(`spread`));var kept=new Map(void log.push(`kept`),log.push(`kept extra`));console.log(log,kept.size);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];new Set(void log.push("set first"),log.push("set extra")),new Map(null,log.push("map extra")),new WeakMap(void 0,log.push("weak map extra")),new WeakSet(void 0,log.push("weak set extra"));try{new Set(log.push("iterated"))}catch(error){log.push(error.name)}new Set(null,log.push("spread"));var kept=new Map(void log.push("kept"),log.push("kept extra"));console.log(log,kept.size);
```

## prints {"mode":"copy"}: code

```
// A collection made and dropped runs only its arguments: it reads none past
// its first, and `void` gives it `undefined`.
var log = [];
new Set(void log.push("set first"), log.push("set extra"));
new Map(null, log.push("map extra"));
new WeakMap(undefined, log.push("weak map extra"));
new WeakSet(void 0, log.push("weak set extra"));
// A first argument it iterates, or a spread past it, keeps it.
try {
	new Set(log.push("iterated"));
} catch (error) {
	log.push(error.name);
}
new Set(null, ...[log.push("spread")]);
var kept = new Map(void log.push("kept"), log.push("kept extra"));
console.log(log, kept.size);

```
