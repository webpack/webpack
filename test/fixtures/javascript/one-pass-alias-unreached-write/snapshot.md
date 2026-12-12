## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] const[20,25] name[26,32] =[33,34] num[35,36] ;[36,37] name[39,42] name[43,47] =[48,49] name[50,56] ;[56,57] if[59,61] ([62,63] false[63,68] )[68,69] name[70,74] =[75,76] num[77,78] ;[78,79] return[81,87] name[88,92] ;[92,93] }[94,95] function[96,104] name[105,111] ([111,112] )[112,113] {[114,115] const[117,122] name[123,129] =[130,131] num[132,133] ;[133,134] name[136,139] name[140,144] =[145,146] name[147,153] ;[153,154] if[156,158] ([159,160] false[160,165] )[165,166] name[167,171] ++/--[171,173] ;[173,174] return[176,182] name[183,187] ;[187,188] }[189,190] function[191,199] name[200,205] ([205,206] )[206,207] {[208,209] const[211,216] name[217,223] =[224,225] num[226,227] ;[227,228] name[230,233] name[234,239] =[240,241] name[242,248] ,[248,249] name[252,258] =[259,260] name[261,266] ;[266,267] if[269,271] ([272,273] false[273,278] )[278,279] {[280,281] name[284,289] =[290,291] num[292,293] ;[293,294] name[297,303] =[304,305] num[306,307] ;[307,308] }[310,311] return[313,319] name[320,325] +/-[326,327] name[328,334] ;[334,335] }[336,337] function[338,346] name[347,353] ([353,354] )[354,355] {[356,357] const[359,364] name[365,371] =[372,373] num[374,375] ;[375,376] name[378,381] name[382,386] =[387,388] name[389,395] ;[395,396] return[398,404] function[405,413] ([414,415] )[415,416] {[417,418] if[421,423] ([424,425] false[425,430] )[430,431] name[432,436] =[437,438] num[439,440] ;[440,441] return[444,450] name[451,455] ;[455,456] }[458,459] ;[459,460] }[461,462] function[463,471] name[472,477] ([477,478] )[478,479] {[480,481] const[483,488] name[489,495] =[496,497] num[498,499] ;[499,500] name[502,505] name[506,510] =[511,512] name[513,519] ;[519,520] if[522,524] ([525,526] false[526,531] )[531,532] for[533,536] ([537,538] name[538,542] in[543,545] {[546,547] name[548,549] :[549,550] num[551,552] }[553,554] )[554,555] ;[555,556] return[558,564] name[565,569] ;[569,570] }[571,572] name[573,580] .[580,581] name[581,584] ([584,585] name[585,590] ([590,591] )[591,592] ,[592,593] name[594,600] ([600,601] )[601,602] ,[602,603] name[604,609] ([609,610] )[610,611] ,[611,612] name[613,619] ([619,620] )[620,621] ([621,622] )[622,623] ,[623,624] name[625,630] ([630,631] )[631,632] )[632,633] ;[633,634] end=635
```

## parses: tree

```
Program[0,635] sourceType="module"
  body[0]: FunctionDeclaration[0,95]
    id: Identifier[9,14] name="alias"
    body: BlockStatement[17,95]
      body[0]: VariableDeclaration[20,37] kind="const"
        declarations: VariableDeclarator[26,36]
          id: Identifier[26,32] name="stable"
          init: Literal[35,36] value=1 raw="1"
      body[1]: VariableDeclaration[39,57] kind="let"
        declarations: VariableDeclarator[43,56]
          id: Identifier[43,47] name="copy"
          init: Identifier[50,56] name="stable"
      body[2]: IfStatement[59,79]
        test: Literal[63,68] value=false raw="false"
        consequent: ExpressionStatement[70,79]
          expression: AssignmentExpression[70,78] operator="="
            left: Identifier[70,74] name="copy"
            right: Literal[77,78] value=2 raw="2"
      body[3]: ReturnStatement[81,93]
        argument: Identifier[88,92] name="copy"
  body[1]: FunctionDeclaration[96,190]
    id: Identifier[105,111] name="update"
    body: BlockStatement[114,190]
      body[0]: VariableDeclaration[117,134] kind="const"
        declarations: VariableDeclarator[123,133]
          id: Identifier[123,129] name="stable"
          init: Literal[132,133] value=1 raw="1"
      body[1]: VariableDeclaration[136,154] kind="let"
        declarations: VariableDeclarator[140,153]
          id: Identifier[140,144] name="copy"
          init: Identifier[147,153] name="stable"
      body[2]: IfStatement[156,174]
        test: Literal[160,165] value=false raw="false"
        consequent: ExpressionStatement[167,174]
          expression: UpdateExpression[167,173] operator="++"
            argument: Identifier[167,171] name="copy"
      body[3]: ReturnStatement[176,188]
        argument: Identifier[183,187] name="copy"
  body[2]: FunctionDeclaration[191,337]
    id: Identifier[200,205] name="chain"
    body: BlockStatement[208,337]
      body[0]: VariableDeclaration[211,228] kind="const"
        declarations: VariableDeclarator[217,227]
          id: Identifier[217,223] name="stable"
          init: Literal[226,227] value=1 raw="1"
      body[1]: VariableDeclaration[230,267] kind="let"
        declarations[0]: VariableDeclarator[234,248]
          id: Identifier[234,239] name="first"
          init: Identifier[242,248] name="stable"
        declarations[1]: VariableDeclarator[252,266]
          id: Identifier[252,258] name="second"
          init: Identifier[261,266] name="first"
      body[2]: IfStatement[269,311]
        test: Literal[273,278] value=false raw="false"
        consequent: BlockStatement[280,311]
          body[0]: ExpressionStatement[284,294]
            expression: AssignmentExpression[284,293] operator="="
              left: Identifier[284,289] name="first"
              right: Literal[292,293] value=2 raw="2"
          body[1]: ExpressionStatement[297,308]
            expression: AssignmentExpression[297,307] operator="="
              left: Identifier[297,303] name="second"
              right: Literal[306,307] value=3 raw="3"
      body[3]: ReturnStatement[313,335]
        argument: BinaryExpression[320,334] operator="+"
          left: Identifier[320,325] name="first"
          right: Identifier[328,334] name="second"
  body[3]: FunctionDeclaration[338,462]
    id: Identifier[347,353] name="nested"
    body: BlockStatement[356,462]
      body[0]: VariableDeclaration[359,376] kind="const"
        declarations: VariableDeclarator[365,375]
          id: Identifier[365,371] name="stable"
          init: Literal[374,375] value=1 raw="1"
      body[1]: VariableDeclaration[378,396] kind="let"
        declarations: VariableDeclarator[382,395]
          id: Identifier[382,386] name="copy"
          init: Identifier[389,395] name="stable"
      body[2]: ReturnStatement[398,460]
        argument: FunctionExpression[405,459]
          body: BlockStatement[417,459]
            body[0]: IfStatement[421,441]
              test: Literal[425,430] value=false raw="false"
              consequent: ExpressionStatement[432,441]
                expression: AssignmentExpression[432,440] operator="="
                  left: Identifier[432,436] name="copy"
                  right: Literal[439,440] value=5 raw="5"
            body[1]: ReturnStatement[444,456]
              argument: Identifier[451,455] name="copy"
  body[4]: FunctionDeclaration[463,572]
    id: Identifier[472,477] name="forIn"
    body: BlockStatement[480,572]
      body[0]: VariableDeclaration[483,500] kind="const"
        declarations: VariableDeclarator[489,499]
          id: Identifier[489,495] name="stable"
          init: Literal[498,499] value=1 raw="1"
      body[1]: VariableDeclaration[502,520] kind="let"
        declarations: VariableDeclarator[506,519]
          id: Identifier[506,510] name="copy"
          init: Identifier[513,519] name="stable"
      body[2]: IfStatement[522,556]
        test: Literal[526,531] value=false raw="false"
        consequent: ForInStatement[533,556]
          left: Identifier[538,542] name="copy"
          right: ObjectExpression[546,554]
            properties: Property[548,552] kind="init"
              key: Identifier[548,549] name="q"
              value: Literal[551,552] value=1 raw="1"
          body: EmptyStatement[555,556]
      body[3]: ReturnStatement[558,570]
        argument: Identifier[565,569] name="copy"
  body[5]: ExpressionStatement[573,634]
    expression: CallExpression[573,633]
      callee: MemberExpression[573,584]
        object: Identifier[573,580] name="console"
        property: Identifier[581,584] name="log"
      arguments[0]: CallExpression[585,592]
        callee: Identifier[585,590] name="alias"
      arguments[1]: CallExpression[594,602]
        callee: Identifier[594,600] name="update"
      arguments[2]: CallExpression[604,611]
        callee: Identifier[604,609] name="chain"
      arguments[3]: CallExpression[613,623]
        callee: CallExpression[613,621]
          callee: Identifier[613,619] name="nested"
      arguments[4]: CallExpression[625,632]
        callee: Identifier[625,630] name="forIn"
```

## prints {"mode":"beautify"}: code

```
function alias() {
  const stable = 1;
  let copy = stable;
  if (false) copy = 2;
  return copy;
}
function update() {
  const stable = 1;
  let copy = stable;
  if (false) copy++;
  return copy;
}
function chain() {
  const stable = 1;
  let first = stable, second = first;
  if (false) {
    first = 2;
    second = 3;
  }
  return first + second;
}
function nested() {
  const stable = 1;
  let copy = stable;
  return function() {
    if (false) copy = 5;
    return copy;
  };
}
function forIn() {
  const stable = 1;
  let copy = stable;
  if (false) for (copy in { q: 1 }) ;
  return copy;
}
console.log(alias(), update(), chain(), nested()(), forIn());
```

## prints {"mode":"minify"}: code

```
function alias(){const stable=1;let copy=stable;if(false)copy=2;return copy}function update(){const stable=1;let copy=stable;if(false)copy++;return copy}function chain(){const stable=1;let first=stable,second=first;if(false){first=2;second=3}return first+second}function nested(){const stable=1;let copy=stable;return function(){if(false)copy=5;return copy}}function forIn(){const stable=1;let copy=stable;if(false)for(copy in{q:1});return copy}console.log(alias(),update(),chain(),nested()(),forIn());
```

## prints {"mode":"minify","compress":{"deadCode":false},"mangle":false}: code

```
function alias(){if(0)stable=2;return 1}function update(){if(0)stable++;return 1}function chain(){if(0)stable=2,stable=3;return 2}function nested(){return function(){if(0)stable=5;return 1}}function forIn(){if(0)for(stable in{q:1});return 1}console.log(alias(),update(),chain(),nested()(),forIn());
```

## prints {"mode":"minify","compress":{"deadCode":false},"mangle":true}: code

```
function alias(){if(0)stable=2;return 1}function update(){if(0)stable++;return 1}function chain(){if(0)stable=2,stable=3;return 2}function nested(){return function(){if(0)stable=5;return 1}}function forIn(){if(0)for(stable in{q:1});return 1}console.log(alias(),update(),chain(),nested()(),forIn());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function alias(){return 1}function update(){return 1}function chain(){return 2}function nested(){return function(){return 1}}function forIn(){return 1}console.log(alias(),update(),chain(),nested()(),forIn());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
console.log(1,1,2,1,1);
```

## prints {"mode":"copy"}: code

```
function alias() {
	const stable = 1;
	let copy = stable;
	if (false) copy = 2;
	return copy;
}
function update() {
	const stable = 1;
	let copy = stable;
	if (false) copy++;
	return copy;
}
function chain() {
	const stable = 1;
	let first = stable,
		second = first;
	if (false) {
		first = 2;
		second = 3;
	}
	return first + second;
}
function nested() {
	const stable = 1;
	let copy = stable;
	return function () {
		if (false) copy = 5;
		return copy;
	};
}
function forIn() {
	const stable = 1;
	let copy = stable;
	if (false) for (copy in { q: 1 });
	return copy;
}
console.log(alias(), update(), chain(), nested()(), forIn());

```
