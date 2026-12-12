## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,18] )[18,19] {[20,21] return[23,29] name[30,35] %[36,37] num[38,39] ==/!=/===/!==[40,43] num[44,45] ;[45,46] }[47,48] function[49,57] name[58,64] ([64,65] name[65,66] ,[66,67] name[68,69] )[69,70] {[71,72] return[74,80] name[81,82] *[83,84] num[85,86] ==/!=/===/!==[87,90] name[91,92] *[93,94] num[95,96] ;[96,97] }[98,99] function[100,108] name[109,118] ([118,119] name[119,123] )[123,124] {[125,126] return[128,134] name[135,139] .[139,140] name[140,146] %[147,148] num[149,150] ==/!=/===/!==[151,154] num[155,156] ;[156,157] }[158,159] function[160,168] name[169,176] ([176,177] name[177,178] ,[178,179] name[180,181] )[181,182] {[183,184] return[186,192] name[193,194] *[195,196] name[197,198] ==/!=/===/!==[199,202] num[203,204] ;[204,205] }[206,207] function[208,216] name[217,220] ([220,221] name[221,226] )[226,227] {[228,229] try[231,234] {[235,236] return[239,245] name[246,251] %[252,253] num[254,255] ==/!=/===/!==[256,259] num[260,261] ;[261,262] }[264,265] catch[266,271] ([272,273] name[273,278] )[278,279] {[280,281] return[284,290] name[291,296] .[296,297] name[297,301] ;[301,302] }[304,305] }[306,307] name[308,315] .[315,316] name[316,319] ([319,320] name[322,325] ([325,326] num[326,327] )[327,328] ,[328,329] name[331,334] ([334,335] string[335,338|336,337]="4" )[338,339] ,[339,340] name[342,348] ([348,349] num[349,350] ,[350,351] num[352,353] )[353,354] ,[354,355] name[357,366] ([366,367] [[367,368] num[368,369] ][369,370] )[370,371] ,[371,372] name[374,381] ([381,382] num[382,384]=1n ,[384,385] num[386,388]=1n )[388,389] ,[389,390] name[392,395] ([395,396] num[396,398]=3n )[398,399] ,[399,400] +/-[402,403] ([403,404] name[404,407] .[407,408] name[408,414] /[415,416] num[417,418] )[418,419] )[420,421] ;[421,422] end=423
```

## parses: tree

```
Program[0,423] sourceType="module"
  body[0]: FunctionDeclaration[0,48]
    id: Identifier[9,12] name="odd"
    params: Identifier[13,18] name="value"
    body: BlockStatement[20,48]
      body: ReturnStatement[23,46]
        argument: BinaryExpression[30,45] operator="!=="
          left: BinaryExpression[30,39] operator="%"
            left: Identifier[30,35] name="value"
            right: Literal[38,39] value=2 raw="2"
          right: Literal[44,45] value=0 raw="0"
  body[1]: FunctionDeclaration[49,99]
    id: Identifier[58,64] name="scaled"
    params[0]: Identifier[65,66] name="a"
    params[1]: Identifier[68,69] name="b"
    body: BlockStatement[71,99]
      body: ReturnStatement[74,97]
        argument: BinaryExpression[81,96] operator="==="
          left: BinaryExpression[81,86] operator="*"
            left: Identifier[81,82] name="a"
            right: Literal[85,86] value=2 raw="2"
          right: BinaryExpression[91,96] operator="*"
            left: Identifier[91,92] name="b"
            right: Literal[95,96] value=3 raw="3"
  body[2]: FunctionDeclaration[100,159]
    id: Identifier[109,118] name="lengthOdd"
    params: Identifier[119,123] name="list"
    body: BlockStatement[125,159]
      body: ReturnStatement[128,157]
        argument: BinaryExpression[135,156] operator="==="
          left: BinaryExpression[135,150] operator="%"
            left: MemberExpression[135,146]
              object: Identifier[135,139] name="list"
              property: Identifier[140,146] name="length"
            right: Literal[149,150] value=2 raw="2"
          right: Literal[155,156] value=1 raw="1"
  body[3]: FunctionDeclaration[160,207]
    id: Identifier[169,176] name="unknown"
    params[0]: Identifier[177,178] name="a"
    params[1]: Identifier[180,181] name="b"
    body: BlockStatement[183,207]
      body: ReturnStatement[186,205]
        argument: BinaryExpression[193,204] operator="==="
          left: BinaryExpression[193,198] operator="*"
            left: Identifier[193,194] name="a"
            right: Identifier[197,198] name="b"
          right: Literal[203,204] value=1 raw="1"
  body[4]: FunctionDeclaration[208,307]
    id: Identifier[217,220] name="big"
    params: Identifier[221,226] name="value"
    body: BlockStatement[228,307]
      body: TryStatement[231,305]
        block: BlockStatement[235,265]
          body: ReturnStatement[239,262]
            argument: BinaryExpression[246,261] operator="!=="
              left: BinaryExpression[246,255] operator="%"
                left: Identifier[246,251] name="value"
                right: Literal[254,255] value=2 raw="2"
              right: Literal[260,261] value=0 raw="0"
        handler: CatchClause[266,305]
          param: Identifier[273,278] name="error"
          body: BlockStatement[280,305]
            body: ReturnStatement[284,302]
              argument: MemberExpression[291,301]
                object: Identifier[291,296] name="error"
                property: Identifier[297,301] name="name"
  body[5]: ExpressionStatement[308,422]
    expression: CallExpression[308,421]
      callee: MemberExpression[308,319]
        object: Identifier[308,315] name="console"
        property: Identifier[316,319] name="log"
      arguments[0]: CallExpression[322,328]
        callee: Identifier[322,325] name="odd"
        arguments: Literal[326,327] value=3 raw="3"
      arguments[1]: CallExpression[331,339]
        callee: Identifier[331,334] name="odd"
        arguments: Literal[335,338] value="4" raw="\"4\""
      arguments[2]: CallExpression[342,354]
        callee: Identifier[342,348] name="scaled"
        arguments[0]: Literal[349,350] value=3 raw="3"
        arguments[1]: Literal[352,353] value=2 raw="2"
      arguments[3]: CallExpression[357,371]
        callee: Identifier[357,366] name="lengthOdd"
        arguments: ArrayExpression[367,370]
          elements: Literal[368,369] value=1 raw="1"
      arguments[4]: CallExpression[374,389]
        callee: Identifier[374,381] name="unknown"
        arguments[0]: Literal[382,384] value=1n raw="1n"
        arguments[1]: Literal[386,388] value=1n raw="1n"
      arguments[5]: CallExpression[392,399]
        callee: Identifier[392,395] name="big"
        arguments: Literal[396,398] value=3n raw="3n"
      arguments[6]: UnaryExpression[402,419] prefix operator="+"
        argument: BinaryExpression[404,418] operator="/"
          left: MemberExpression[404,414]
            object: Identifier[404,407] name="odd"
            property: Identifier[408,414] name="length"
          right: Literal[417,418] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function odd(value) {
  return value % 2 !== 0;
}
function scaled(a, b) {
  return a * 2 === b * 3;
}
function lengthOdd(list) {
  return list.length % 2 === 1;
}
function unknown(a, b) {
  return a * b === 1;
}
function big(value) {
  try {
    return value % 2 !== 0;
  } catch (error) {
    return error.name;
  }
}
console.log(
  odd(3),
  odd("4"),
  scaled(3, 2),
  lengthOdd([1]),
  unknown(1n, 1n),
  big(3n),
  +(odd.length / 2)
);
```

## prints {"mode":"minify"}: code

```
function odd(value){return value%2!==0}function scaled(a,b){return a*2===b*3}function lengthOdd(list){return list.length%2===1}function unknown(a,b){return a*b===1}function big(value){try{return value%2!==0}catch(error){return error.name}}console.log(odd(3),odd("4"),scaled(3,2),lengthOdd([1]),unknown(1n,1n),big(3n),+(odd.length/2));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function odd(value){return value%2!=0}function scaled(a,b){return a*2==b*3}function lengthOdd(list){return list.length%2==1}function unknown(a,b){return a*b===1}function big(value){try{return value%2!=0}catch(error){return error.name}}console.log(odd(3),odd("4"),scaled(3,2),lengthOdd([1]),unknown(1n,1n),big(3n),.5);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function odd(n){return n%2!=0}function scaled(n,e){return n*2==e*3}function lengthOdd(n){return n.length%2==1}function unknown(n,e){return n*e===1}function big(n){try{return n%2!=0}catch(n){return n.name}}console.log(odd(3),odd("4"),scaled(3,2),lengthOdd([1]),unknown(1n,1n),big(3n),.5);
```

## prints {"mode":"copy"}: code

```
function odd(value) {
	return value % 2 !== 0;
}
function scaled(a, b) {
	return a * 2 === b * 3;
}
function lengthOdd(list) {
	return list.length % 2 === 1;
}
function unknown(a, b) {
	return a * b === 1;
}
function big(value) {
	try {
		return value % 2 !== 0;
	} catch (error) {
		return error.name;
	}
}
console.log(
	odd(3),
	odd("4"),
	scaled(3, 2),
	lengthOdd([1]),
	unknown(1n, 1n),
	big(3n),
	+(odd.length / 2)
);

```
