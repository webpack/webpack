## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] null[13,17] ;[17,18] const[19,24] name[25,28] =[29,30] [[31,32] ][32,33] ;[33,34] const[35,40] name[41,45] =[46,47] ([48,49] name[49,54] )[54,55] =>[56,58] {[59,60] name[62,65] .[65,66] name[66,70] ([70,71] string[71,77|72,76]="read" )[77,78] ;[78,79] return[81,87] name[88,93] ;[93,94] }[95,96] ;[96,97] const[98,103] name[104,110] =[111,112] {[113,114] name[115,120] :[120,121] {[122,123] name[124,128] :[128,129] num[130,131] ,[131,132] name[133,137] :[137,138] ([139,140] )[140,141] =>[142,144] num[145,146] }[147,148] ,[148,149] name[150,154] :[154,155] null[156,160] }[161,162] ;[162,163] comment[165,229|167,229|165,167]// name[230,233] .[233,234] name[234,238] ([238,239] ([239,240] name[240,244] ([244,245] name[245,249] )[249,250] ?.[250,252] name[252,257] )[257,258] ?.[258,260] name[260,264] ,[264,265] ([266,267] name[267,271] ([271,272] name[272,278] )[278,279] ?.[279,281] name[281,286] )[286,287] ?.[287,289] [[289,290] string[290,296|291,295]="leaf" ][296,297] )[297,298] ;[298,299] name[300,303] .[303,304] name[304,308] ([308,309] ([309,310] name[310,314] ([314,315] name[315,321] )[321,322] ?.[322,324] name[324,328] )[328,329] ?.[329,331] ([331,332] name[332,336] ([336,337] num[337,338] )[338,339] )[339,340] )[340,341] ;[341,342] comment[344,407|346,407|344,346]// for[408,411] ([412,413] const[413,418] name[419,422] name[423,425] [[426,427] ([429,430] )[430,431] =>[432,434] ([435,436] name[436,440] ([440,441] name[441,445] )[445,446] ?.[446,448] name[448,453] )[453,454] .[454,455] name[455,459] ,[459,460] ([462,463] )[463,464] =>[465,467] ([468,469] name[469,473] ([473,474] name[474,478] )[478,479] ?.[479,481] name[481,486] )[486,487] ([487,488] )[488,489] ,[489,490] ([492,493] )[493,494] =>[495,497] ([498,499] name[499,503] ([503,504] name[504,510] )[510,511] ?.[511,513] name[513,517] )[517,518] ([518,519] name[519,523] ([523,524] num[524,525] )[525,526] )[526,527] ,[527,528] ([530,531] )[531,532] =>[533,535] ([536,537] name[537,541] ([541,542] name[542,548] )[548,549] ?.[549,551] name[551,556] )[556,557] .[557,558] name[558,562] ][563,564] )[564,565] {[566,567] try[569,572] {[573,574] name[577,580] .[580,581] name[581,585] ([585,586] name[586,589] ([589,590] )[590,591] )[591,592] ;[592,593] }[595,596] catch[597,602] ([603,604] name[604,609] )[609,610] {[611,612] name[615,618] .[618,619] name[619,623] ([623,624] name[624,629] .[629,630] name[630,634] )[634,635] ;[635,636] }[638,639] }[640,641] name[643,650] .[650,651] name[651,654] ([654,655] name[655,658] .[658,659] name[659,663] ([663,664] )[664,665] )[665,666] ;[666,667] end=668
```

## parses: tree

```
Program[0,668] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,10] name="none"
      init: Literal[13,17] raw="null"
  body[1]: VariableDeclaration[19,34] kind="const"
    declarations: VariableDeclarator[25,33]
      id: Identifier[25,28] name="log"
      init: ArrayExpression[31,33]
  body[2]: VariableDeclaration[35,97] kind="const"
    declarations: VariableDeclarator[41,96]
      id: Identifier[41,45] name="read"
      init: ArrowFunctionExpression[48,96]
        params: Identifier[49,54] name="value"
        body: BlockStatement[59,96]
          body[0]: ExpressionStatement[62,79]
            expression: CallExpression[62,78]
              callee: MemberExpression[62,70]
                object: Identifier[62,65] name="log"
                property: Identifier[66,70] name="push"
              arguments: Literal[71,77] value="read" raw="\"read\""
          body[1]: ReturnStatement[81,94]
            argument: Identifier[88,93] name="value"
  body[3]: VariableDeclaration[98,163] kind="const"
    declarations: VariableDeclarator[104,162]
      id: Identifier[104,110] name="holder"
      init: ObjectExpression[113,162]
        properties[0]: Property[115,148] kind="init"
          key: Identifier[115,120] name="inner"
          value: ObjectExpression[122,148]
            properties[0]: Property[124,131] kind="init"
              key: Identifier[124,128] name="leaf"
              value: Literal[130,131] value=1 raw="1"
            properties[1]: Property[133,146] kind="init"
              key: Identifier[133,137] name="call"
              value: ArrowFunctionExpression[139,146] expression
                body: Literal[145,146] value=2 raw="2"
        properties[1]: Property[150,160] kind="init"
          key: Identifier[150,154] name="call"
          value: Literal[156,160] raw="null"
  body[4]: ExpressionStatement[230,299]
    expression: CallExpression[230,298]
      callee: MemberExpression[230,238]
        object: Identifier[230,233] name="log"
        property: Identifier[234,238] name="push"
      arguments[0]: ChainExpression[239,264]
        expression: MemberExpression[239,264] optional
          object: ChainExpression[240,257]
            expression: MemberExpression[240,257] optional
              object: CallExpression[240,250]
                callee: Identifier[240,244] name="read"
                arguments: Identifier[245,249] name="none"
              property: Identifier[252,257] name="inner"
          property: Identifier[260,264] name="leaf"
      arguments[1]: ChainExpression[266,297]
        expression: MemberExpression[266,297] computed optional
          object: ChainExpression[267,286]
            expression: MemberExpression[267,286] optional
              object: CallExpression[267,279]
                callee: Identifier[267,271] name="read"
                arguments: Identifier[272,278] name="holder"
              property: Identifier[281,286] name="inner"
          property: Literal[290,296] value="leaf" raw="\"leaf\""
  body[5]: ExpressionStatement[300,342]
    expression: CallExpression[300,341]
      callee: MemberExpression[300,308]
        object: Identifier[300,303] name="log"
        property: Identifier[304,308] name="push"
      arguments: ChainExpression[309,340]
        expression: CallExpression[309,340] optional
          callee: ChainExpression[310,328]
            expression: MemberExpression[310,328] optional
              object: CallExpression[310,322]
                callee: Identifier[310,314] name="read"
                arguments: Identifier[315,321] name="holder"
              property: Identifier[324,328] name="call"
          arguments: CallExpression[332,339]
            callee: Identifier[332,336] name="read"
            arguments: Literal[337,338] value=1 raw="1"
  body[6]: ForOfStatement[408,641]
    left: VariableDeclaration[413,422] kind="const"
      declarations: VariableDeclarator[419,422]
        id: Identifier[419,422] name="run"
    right: ArrayExpression[426,564]
      elements[0]: ArrowFunctionExpression[429,459] expression
        body: MemberExpression[435,459]
          object: ChainExpression[436,453]
            expression: MemberExpression[436,453] optional
              object: CallExpression[436,446]
                callee: Identifier[436,440] name="read"
                arguments: Identifier[441,445] name="none"
              property: Identifier[448,453] name="inner"
          property: Identifier[455,459] name="leaf"
      elements[1]: ArrowFunctionExpression[462,489] expression
        body: CallExpression[468,489]
          callee: ChainExpression[469,486]
            expression: MemberExpression[469,486] optional
              object: CallExpression[469,479]
                callee: Identifier[469,473] name="read"
                arguments: Identifier[474,478] name="none"
              property: Identifier[481,486] name="inner"
      elements[2]: ArrowFunctionExpression[492,527] expression
        body: CallExpression[498,527]
          callee: ChainExpression[499,517]
            expression: MemberExpression[499,517] optional
              object: CallExpression[499,511]
                callee: Identifier[499,503] name="read"
                arguments: Identifier[504,510] name="holder"
              property: Identifier[513,517] name="call"
          arguments: CallExpression[519,526]
            callee: Identifier[519,523] name="read"
            arguments: Literal[524,525] value=2 raw="2"
      elements[3]: ArrowFunctionExpression[530,562] expression
        body: MemberExpression[536,562]
          object: ChainExpression[537,556]
            expression: MemberExpression[537,556] optional
              object: CallExpression[537,549]
                callee: Identifier[537,541] name="read"
                arguments: Identifier[542,548] name="holder"
              property: Identifier[551,556] name="inner"
          property: Identifier[558,562] name="leaf"
    body: BlockStatement[566,641]
      body: TryStatement[569,639]
        block: BlockStatement[573,596]
          body: ExpressionStatement[577,593]
            expression: CallExpression[577,592]
              callee: MemberExpression[577,585]
                object: Identifier[577,580] name="log"
                property: Identifier[581,585] name="push"
              arguments: CallExpression[586,591]
                callee: Identifier[586,589] name="run"
        handler: CatchClause[597,639]
          param: Identifier[604,609] name="error"
          body: BlockStatement[611,639]
            body: ExpressionStatement[615,636]
              expression: CallExpression[615,635]
                callee: MemberExpression[615,623]
                  object: Identifier[615,618] name="log"
                  property: Identifier[619,623] name="push"
                arguments: MemberExpression[624,634]
                  object: Identifier[624,629] name="error"
                  property: Identifier[630,634] name="name"
  body[7]: ExpressionStatement[643,667]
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
const none = null;
const log = [];
const read = (value) => {
  log.push("read");
  return value;
};
const holder = { inner: { leaf: 1, call: () => 2 }, call: null };
log.push((read(none)?.inner)?.leaf, (read(holder)?.inner)?.["leaf"]);
log.push((read(holder)?.call)?.(read(1)));
for (
  const run of [
    () => (read(none)?.inner).leaf,
    () => (read(none)?.inner)(),
    () => (read(holder)?.call)(read(2)),
    () => (read(holder)?.inner).leaf
  ]
) {
  try {
    log.push(run());
  } catch (error) {
    log.push(error.name);
  }
}

console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const none=null;const log=[];const read=value=>{log.push("read");return value};const holder={inner:{leaf:1,call:()=>2},call:null};log.push((read(none)?.inner)?.leaf,(read(holder)?.inner)?.["leaf"]);log.push((read(holder)?.call)?.(read(1)));for(const run of[()=>(read(none)?.inner).leaf,()=>(read(none)?.inner)(),()=>(read(holder)?.call)(read(2)),()=>(read(holder)?.inner).leaf]){try{log.push(run())}catch(error){log.push(error.name)}}console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const none=null,log=[],read=value=>(log.push("read"),value),holder={inner:{leaf:1,call:()=>2},call:null};log.push(read(none)?.inner?.leaf,read(holder)?.inner?.leaf),log.push(read(holder)?.call?.(read(1)));for(let run of[()=>(read(none)?.inner).leaf,()=>(read(none)?.inner)(),()=>(read(holder)?.call)(read(2)),()=>(read(holder)?.inner).leaf])try{log.push(run())}catch(error){log.push(error.name)}console.log(log.join());
```

## prints {"mode":"copy"}: code

```
const none = null;
const log = [];
const read = (value) => {
	log.push("read");
	return value;
};
const holder = { inner: { leaf: 1, call: () => 2 }, call: null };

// An optional link after the parentheses reads on as one chain.
log.push((read(none)?.inner)?.leaf, (read(holder)?.inner)?.["leaf"]);
log.push((read(holder)?.call)?.(read(1)));

// A plain one after them throws where the chain gives nothing.
for (const run of [
	() => (read(none)?.inner).leaf,
	() => (read(none)?.inner)(),
	() => (read(holder)?.call)(read(2)),
	() => (read(holder)?.inner).leaf
]) {
	try {
		log.push(run());
	} catch (error) {
		log.push(error.name);
	}
}

console.log(log.join());

```
