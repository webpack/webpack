## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] delete[21,27] name[28,37] [[37,38] num[38,39] ][39,40] ;[40,41] for[43,46] ([47,48] var[51,54] name[55,59] =[60,61] name[62,71] .[71,72] name[72,78] ,[78,79] name[80,84] =[85,86] new[87,90] name[91,96] ([96,97] name[97,101] )[101,102] ,[102,103] name[104,108] =[109,110] num[111,112] ;[112,113] name[116,120] </>/<=/>=[121,122] name[123,127] ;[127,128] name[131,135] ++/--[135,137] )[139,140] name[143,147] [[147,148] name[148,152] ][152,153] =[154,155] name[156,165] [[165,166] name[166,170] ][170,171] ;[171,172] return[174,180] name[181,185] ;[185,186] }[187,188] function[189,197] name[198,202] ([202,203] )[203,204] {[205,206] delete[208,214] name[215,224] [[224,225] num[225,226] ][226,227] ;[227,228] var[230,233] name[234,240] =[241,242] [[243,244] ][244,245] ;[245,246] for[248,251] ([252,253] var[253,256] name[257,262] =[263,264] num[265,266] ;[266,267] name[268,273] </>/<=/>=[274,275] name[276,285] .[285,286] name[286,292] ;[292,293] name[294,299] ++/--[299,301] )[301,302] name[305,311] [[311,312] name[312,317] +/-[318,319] num[320,321] ][321,322] =[323,324] name[325,334] [[334,335] name[335,340] ][340,341] ;[341,342] return[344,350] name[351,357] ;[357,358] }[359,360] function[361,369] name[370,379] ([379,380] )[380,381] {[382,383] name[385,389] ([389,390] string[390,446|391,445]="arguments[Symbol.iterator] = function* () { yield 9; }" )[446,447] ;[447,448] return[450,456] ([457,458] )[458,459] =>[460,462] {[463,464] for[467,470] ([471,472] var[472,475] name[476,477] =[478,479] [[480,481] ][481,482] ,[482,483] name[484,485] =[486,487] num[488,489] ;[489,490] name[491,492] </>/<=/>=[493,494] name[495,504] .[504,505] name[505,511] ;[511,512] name[513,514] ++/--[514,516] )[516,517] name[518,519] [[519,520] name[520,521] ][521,522] =[523,524] name[525,534] [[534,535] name[535,536] ][536,537] ;[537,538] return[541,547] name[548,549] ;[549,550] }[552,553] ;[553,554] }[555,556] var[557,560] name[561,564] =[565,566] name[567,573] ([573,574] num[574,575] ,[575,576] num[577,578] )[578,579] ;[579,580] var[581,584] name[585,590] =[591,592] name[593,597] ([597,598] num[598,599] ,[599,600] num[601,602] ,[602,603] num[604,605] )[605,606] ;[606,607] name[608,615] .[615,616] name[616,619] ([619,620] num[620,621] in[622,624] name[625,628] ,[628,629] name[630,633] .[633,634] name[634,640] ,[640,641] num[642,643] in[644,646] name[647,652] ,[652,653] name[654,659] .[659,660] name[660,666] ,[666,667] name[668,677] ([677,678] num[678,679] ,[679,680] num[681,682] )[682,683] ([683,684] )[684,685] .[685,686] name[686,690] ([690,691] )[691,692] )[692,693] ;[693,694] end=695
```

## parses: tree

```
Program[0,695] sourceType="module"
  body[0]: FunctionDeclaration[0,188]
    id: Identifier[9,15] name="copied"
    body: BlockStatement[18,188]
      body[0]: ExpressionStatement[21,41]
        expression: UnaryExpression[21,40] prefix operator="delete"
          argument: MemberExpression[28,40] computed
            object: Identifier[28,37] name="arguments"
            property: Literal[38,39] value=0 raw="0"
      body[1]: ForStatement[43,172]
        init: VariableDeclaration[51,112] kind="var"
          declarations[0]: VariableDeclarator[55,78]
            id: Identifier[55,59] name="_len"
            init: MemberExpression[62,78]
              object: Identifier[62,71] name="arguments"
              property: Identifier[72,78] name="length"
          declarations[1]: VariableDeclarator[80,102]
            id: Identifier[80,84] name="args"
            init: NewExpression[87,102]
              callee: Identifier[91,96] name="Array"
              arguments: Identifier[97,101] name="_len"
          declarations[2]: VariableDeclarator[104,112]
            id: Identifier[104,108] name="_key"
            init: Literal[111,112] value=0 raw="0"
        test: BinaryExpression[116,127] operator="<"
          left: Identifier[116,120] name="_key"
          right: Identifier[123,127] name="_len"
        update: UpdateExpression[131,137] operator="++"
          argument: Identifier[131,135] name="_key"
        body: ExpressionStatement[143,172]
          expression: AssignmentExpression[143,171] operator="="
            left: MemberExpression[143,153] computed
              object: Identifier[143,147] name="args"
              property: Identifier[148,152] name="_key"
            right: MemberExpression[156,171] computed
              object: Identifier[156,165] name="arguments"
              property: Identifier[166,170] name="_key"
      body[2]: ReturnStatement[174,186]
        argument: Identifier[181,185] name="args"
  body[1]: FunctionDeclaration[189,360]
    id: Identifier[198,202] name="rest"
    body: BlockStatement[205,360]
      body[0]: ExpressionStatement[208,228]
        expression: UnaryExpression[208,227] prefix operator="delete"
          argument: MemberExpression[215,227] computed
            object: Identifier[215,224] name="arguments"
            property: Literal[225,226] value=1 raw="1"
      body[1]: VariableDeclaration[230,246] kind="var"
        declarations: VariableDeclarator[234,245]
          id: Identifier[234,240] name="result"
          init: ArrayExpression[243,245]
      body[2]: ForStatement[248,342]
        init: VariableDeclaration[253,266] kind="var"
          declarations: VariableDeclarator[257,266]
            id: Identifier[257,262] name="index"
            init: Literal[265,266] value=1 raw="1"
        test: BinaryExpression[268,292] operator="<"
          left: Identifier[268,273] name="index"
          right: MemberExpression[276,292]
            object: Identifier[276,285] name="arguments"
            property: Identifier[286,292] name="length"
        update: UpdateExpression[294,301] operator="++"
          argument: Identifier[294,299] name="index"
        body: ExpressionStatement[305,342]
          expression: AssignmentExpression[305,341] operator="="
            left: MemberExpression[305,322] computed
              object: Identifier[305,311] name="result"
              property: BinaryExpression[312,321] operator="-"
                left: Identifier[312,317] name="index"
                right: Literal[320,321] value=1 raw="1"
            right: MemberExpression[325,341] computed
              object: Identifier[325,334] name="arguments"
              property: Identifier[335,340] name="index"
      body[3]: ReturnStatement[344,358]
        argument: Identifier[351,357] name="result"
  body[2]: FunctionDeclaration[361,556]
    id: Identifier[370,379] name="evaluated"
    body: BlockStatement[382,556]
      body[0]: ExpressionStatement[385,448]
        expression: CallExpression[385,447]
          callee: Identifier[385,389] name="eval"
          arguments: Literal[390,446] value="arguments[Symbol.iterator] = function* () { yield 9; }" raw="\"arguments[Symbol.iterator] = function* () { yield 9; }\""
      body[1]: ReturnStatement[450,554]
        argument: ArrowFunctionExpression[457,553]
          body: BlockStatement[463,553]
            body[0]: ForStatement[467,538]
              init: VariableDeclaration[472,489] kind="var"
                declarations[0]: VariableDeclarator[476,482]
                  id: Identifier[476,477] name="r"
                  init: ArrayExpression[480,482]
                declarations[1]: VariableDeclarator[484,489]
                  id: Identifier[484,485] name="i"
                  init: Literal[488,489] value=0 raw="0"
              test: BinaryExpression[491,511] operator="<"
                left: Identifier[491,492] name="i"
                right: MemberExpression[495,511]
                  object: Identifier[495,504] name="arguments"
                  property: Identifier[505,511] name="length"
              update: UpdateExpression[513,516] operator="++"
                argument: Identifier[513,514] name="i"
              body: ExpressionStatement[518,538]
                expression: AssignmentExpression[518,537] operator="="
                  left: MemberExpression[518,522] computed
                    object: Identifier[518,519] name="r"
                    property: Identifier[520,521] name="i"
                  right: MemberExpression[525,537] computed
                    object: Identifier[525,534] name="arguments"
                    property: Identifier[535,536] name="i"
            body[1]: ReturnStatement[541,550]
              argument: Identifier[548,549] name="r"
  body[3]: VariableDeclaration[557,580] kind="var"
    declarations: VariableDeclarator[561,579]
      id: Identifier[561,564] name="all"
      init: CallExpression[567,579]
        callee: Identifier[567,573] name="copied"
        arguments[0]: Literal[574,575] value=1 raw="1"
        arguments[1]: Literal[577,578] value=2 raw="2"
  body[4]: VariableDeclaration[581,607] kind="var"
    declarations: VariableDeclarator[585,606]
      id: Identifier[585,590] name="later"
      init: CallExpression[593,606]
        callee: Identifier[593,597] name="rest"
        arguments[0]: Literal[598,599] value=1 raw="1"
        arguments[1]: Literal[601,602] value=2 raw="2"
        arguments[2]: Literal[604,605] value=3 raw="3"
  body[5]: ExpressionStatement[608,694]
    expression: CallExpression[608,693]
      callee: MemberExpression[608,619]
        object: Identifier[608,615] name="console"
        property: Identifier[616,619] name="log"
      arguments[0]: BinaryExpression[620,628] operator="in"
        left: Literal[620,621] value=0 raw="0"
        right: Identifier[625,628] name="all"
      arguments[1]: MemberExpression[630,640]
        object: Identifier[630,633] name="all"
        property: Identifier[634,640] name="length"
      arguments[2]: BinaryExpression[642,652] operator="in"
        left: Literal[642,643] value=0 raw="0"
        right: Identifier[647,652] name="later"
      arguments[3]: MemberExpression[654,666]
        object: Identifier[654,659] name="later"
        property: Identifier[660,666] name="length"
      arguments[4]: CallExpression[668,692]
        callee: MemberExpression[668,690]
          object: CallExpression[668,685]
            callee: CallExpression[668,683]
              callee: Identifier[668,677] name="evaluated"
              arguments[0]: Literal[678,679] value=1 raw="1"
              arguments[1]: Literal[681,682] value=2 raw="2"
          property: Identifier[686,690] name="join"
```

## prints {"mode":"beautify"}: code

```
function copied() {
  delete arguments[0];
  for (
    var _len = arguments.length, args = new Array(_len), _key = 0; _key <
      _len; _key++
  ) args[_key] = arguments[_key];
  return args;
}
function rest() {
  delete arguments[1];
  var result = [];
  for (var index = 1; index < arguments.length; index++) result[index - 1] =
    arguments[index];
  return result;
}
function evaluated() {
  eval("arguments[Symbol.iterator] = function* () { yield 9; }");
  return () => {
    for (var r = [], i = 0; i < arguments.length; i++) r[i] = arguments[i];
    return r;
  };
}
var all = copied(1, 2);
var later = rest(1, 2, 3);
console.log(
  0 in all,
  all.length,
  0 in later,
  later.length,
  evaluated(1, 2)().join()
);
```

## prints {"mode":"minify"}: code

```
function copied(){delete arguments[0];for(var _len=arguments.length,args=new Array(_len),_key=0;_key<_len;_key++)args[_key]=arguments[_key];return args}function rest(){delete arguments[1];var result=[];for(var index=1;index<arguments.length;index++)result[index-1]=arguments[index];return result}function evaluated(){eval("arguments[Symbol.iterator] = function* () { yield 9; }");return()=>{for(var r=[],i=0;i<arguments.length;i++)r[i]=arguments[i];return r}}var all=copied(1,2);var later=rest(1,2,3);console.log(0 in all,all.length,0 in later,later.length,evaluated(1,2)().join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function copied(){delete arguments[0];for(var _len=arguments.length,args=new Array(_len),_key=0;_key<_len;_key++)args[_key]=arguments[_key];return args}function rest(){delete arguments[1];var result=[];for(var index=1;index<arguments.length;index++)result[index-1]=arguments[index];return result}function evaluated(){eval("arguments[Symbol.iterator] = function* () { yield 9; }");return()=>{for(var r=[],i=0;i<arguments.length;i++)r[i]=arguments[i];return r}}var all=copied(1,2),later=rest(1,2,3);console.log(0 in all,all.length,0 in later,later.length,evaluated(1,2)().join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function copied(){delete arguments[0];for(var _len=arguments.length,args=new Array(_len),_key=0;_key<_len;_key++)args[_key]=arguments[_key];return args}function rest(){delete arguments[1];var result=[];for(var index=1;index<arguments.length;index++)result[index-1]=arguments[index];return result}function evaluated(){eval(`arguments[Symbol.iterator] = function* () { yield 9; }`);return()=>{for(var r=[],i=0;i<arguments.length;i++)r[i]=arguments[i];return r}}var all=copied(1,2),later=rest(1,2,3);console.log(0 in all,all.length,0 in later,later.length,evaluated(1,2)().join());
```

## prints {"mode":"copy"}: code

```
function copied() {
	delete arguments[0];
	for (
		var _len = arguments.length, args = new Array(_len), _key = 0;
		_key < _len;
		_key++
	)
		args[_key] = arguments[_key];
	return args;
}
function rest() {
	delete arguments[1];
	var result = [];
	for (var index = 1; index < arguments.length; index++)
		result[index - 1] = arguments[index];
	return result;
}
function evaluated() {
	eval("arguments[Symbol.iterator] = function* () { yield 9; }");
	return () => {
		for (var r = [], i = 0; i < arguments.length; i++) r[i] = arguments[i];
		return r;
	};
}
var all = copied(1, 2);
var later = rest(1, 2, 3);
console.log(0 in all, all.length, 0 in later, later.length, evaluated(1, 2)().join());

```
