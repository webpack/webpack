## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,24] ,[24,25] name[26,34] ,[34,35] name[36,40] ,[40,41] name[42,47] )[47,48] {[49,50] if[52,54] ([55,56] name[56,60] .[60,61] name[61,67] ==/!=/===/!==[68,71] name[72,80] .[80,81] name[81,87] )[87,88] {[89,90] return[93,99] false[100,105] ;[105,106] }[108,109] return[111,117] name[118,123] ([123,124] name[124,130] ,[130,131] name[132,140] ,[140,141] name[142,146] )[146,147] ;[147,148] }[149,150] function[151,159] name[160,169] ([169,170] name[170,176] ,[176,177] name[178,186] ,[186,187] name[188,192] ,[192,193] name[194,199] )[199,200] {[201,202] if[204,206] ([207,208] name[208,212] .[212,213] name[213,219] ==/!=/===/!==[220,222] name[223,231] .[231,232] name[232,238] )[238,239] return[240,246] false[247,252] ;[252,253] return[255,261] name[262,267] ([267,268] name[268,274] ,[274,275] name[276,284] ,[284,285] name[286,290] )[290,291] ||[292,294] name[295,303] ;[303,304] }[305,306] var[307,310] name[311,317] =[318,319] [[320,321] ([321,322] )[322,323] =>[324,326] true[327,331] ,[331,332] ([333,334] )[334,335] =>[336,338] num[339,340] ][340,341] ;[341,342] for[343,346] ([347,348] var[348,351] name[352,357] name[358,360] name[361,367] )[367,368] {[369,370] name[372,379] .[379,380] name[380,383] ([383,384] name[387,395] ([395,396] num[396,397] ,[397,398] [[399,400] num[400,401] ,[401,402] num[403,404] ][404,405] ,[405,406] [[407,408] string[408,411|409,410]="a" ,[411,412] string[413,416|414,415]="b" ][416,417] ,[417,418] name[419,424] )[424,425] ,[425,426] name[429,437] ([437,438] num[438,439] ,[439,440] [[441,442] num[442,443] ][443,444] ,[444,445] [[446,447] string[447,450|448,449]="a" ,[450,451] string[452,455|453,454]="b" ][455,456] ,[456,457] name[458,463] )[463,464] ,[464,465] name[468,477] ([477,478] num[478,479] ,[479,480] {[481,482] name[483,489] :[489,490] string[491,494|492,493]="2" }[495,496] ,[496,497] [[498,499] string[499,502|500,501]="a" ,[502,503] string[504,507|505,506]="b" ][507,508] ,[508,509] name[510,515] )[515,516] ,[516,517] name[520,529] ([529,530] num[530,531] ,[531,532] [[533,534] num[534,535] ][535,536] ,[536,537] [[538,539] string[539,542|540,541]="a" ,[542,543] string[544,547|545,546]="b" ][547,548] ,[548,549] name[550,555] )[555,556] )[558,559] ;[559,560] }[561,562] end=563
```

## parses: tree

```
Program[0,563] sourceType="module"
  body[0]: FunctionDeclaration[0,150]
    id: Identifier[9,17] name="sameKeys"
    params[0]: Identifier[18,24] name="actual"
    params[1]: Identifier[26,34] name="expected"
    params[2]: Identifier[36,40] name="keys"
    params[3]: Identifier[42,47] name="check"
    body: BlockStatement[49,150]
      body[0]: IfStatement[52,109]
        test: BinaryExpression[56,87] operator="!=="
          left: MemberExpression[56,67]
            object: Identifier[56,60] name="keys"
            property: Identifier[61,67] name="length"
          right: MemberExpression[72,87]
            object: Identifier[72,80] name="expected"
            property: Identifier[81,87] name="length"
        consequent: BlockStatement[89,109]
          body: ReturnStatement[93,106]
            argument: Literal[100,105] value=false raw="false"
      body[1]: ReturnStatement[111,148]
        argument: CallExpression[118,147]
          callee: Identifier[118,123] name="check"
          arguments[0]: Identifier[124,130] name="actual"
          arguments[1]: Identifier[132,140] name="expected"
          arguments[2]: Identifier[142,146] name="keys"
  body[1]: FunctionDeclaration[151,306]
    id: Identifier[160,169] name="looseKeys"
    params[0]: Identifier[170,176] name="actual"
    params[1]: Identifier[178,186] name="expected"
    params[2]: Identifier[188,192] name="keys"
    params[3]: Identifier[194,199] name="check"
    body: BlockStatement[201,306]
      body[0]: IfStatement[204,253]
        test: BinaryExpression[208,238] operator="=="
          left: MemberExpression[208,219]
            object: Identifier[208,212] name="keys"
            property: Identifier[213,219] name="length"
          right: MemberExpression[223,238]
            object: Identifier[223,231] name="expected"
            property: Identifier[232,238] name="length"
        consequent: ReturnStatement[240,253]
          argument: Literal[247,252] value=false raw="false"
      body[1]: ReturnStatement[255,304]
        argument: LogicalExpression[262,303] operator="||"
          left: CallExpression[262,291]
            callee: Identifier[262,267] name="check"
            arguments[0]: Identifier[268,274] name="actual"
            arguments[1]: Identifier[276,284] name="expected"
            arguments[2]: Identifier[286,290] name="keys"
          right: Identifier[295,303] name="expected"
  body[2]: VariableDeclaration[307,342] kind="var"
    declarations: VariableDeclarator[311,341]
      id: Identifier[311,317] name="checks"
      init: ArrayExpression[320,341]
        elements[0]: ArrowFunctionExpression[321,331] expression
          body: Literal[327,331] value=true raw="true"
        elements[1]: ArrowFunctionExpression[333,340] expression
          body: Literal[339,340] value=0 raw="0"
  body[3]: ForOfStatement[343,562]
    left: VariableDeclaration[348,357] kind="var"
      declarations: VariableDeclarator[352,357]
        id: Identifier[352,357] name="check"
    right: Identifier[361,367] name="checks"
    body: BlockStatement[369,562]
      body: ExpressionStatement[372,560]
        expression: CallExpression[372,559]
          callee: MemberExpression[372,383]
            object: Identifier[372,379] name="console"
            property: Identifier[380,383] name="log"
          arguments[0]: CallExpression[387,425]
            callee: Identifier[387,395] name="sameKeys"
            arguments[0]: Literal[396,397] value=1 raw="1"
            arguments[1]: ArrayExpression[399,405]
              elements[0]: Literal[400,401] value=1 raw="1"
              elements[1]: Literal[403,404] value=2 raw="2"
            arguments[2]: ArrayExpression[407,417]
              elements[0]: Literal[408,411] value="a" raw="\"a\""
              elements[1]: Literal[413,416] value="b" raw="\"b\""
            arguments[3]: Identifier[419,424] name="check"
          arguments[1]: CallExpression[429,464]
            callee: Identifier[429,437] name="sameKeys"
            arguments[0]: Literal[438,439] value=1 raw="1"
            arguments[1]: ArrayExpression[441,444]
              elements: Literal[442,443] value=1 raw="1"
            arguments[2]: ArrayExpression[446,456]
              elements[0]: Literal[447,450] value="a" raw="\"a\""
              elements[1]: Literal[452,455] value="b" raw="\"b\""
            arguments[3]: Identifier[458,463] name="check"
          arguments[2]: CallExpression[468,516]
            callee: Identifier[468,477] name="looseKeys"
            arguments[0]: Literal[478,479] value=1 raw="1"
            arguments[1]: ObjectExpression[481,496]
              properties: Property[483,494] kind="init"
                key: Identifier[483,489] name="length"
                value: Literal[491,494] value="2" raw="\"2\""
            arguments[2]: ArrayExpression[498,508]
              elements[0]: Literal[499,502] value="a" raw="\"a\""
              elements[1]: Literal[504,507] value="b" raw="\"b\""
            arguments[3]: Identifier[510,515] name="check"
          arguments[3]: CallExpression[520,556]
            callee: Identifier[520,529] name="looseKeys"
            arguments[0]: Literal[530,531] value=1 raw="1"
            arguments[1]: ArrayExpression[533,536]
              elements: Literal[534,535] value=1 raw="1"
            arguments[2]: ArrayExpression[538,548]
              elements[0]: Literal[539,542] value="a" raw="\"a\""
              elements[1]: Literal[544,547] value="b" raw="\"b\""
            arguments[3]: Identifier[550,555] name="check"
```

## prints {"mode":"beautify"}: code

```
function sameKeys(actual, expected, keys, check) {
  if (keys.length !== expected.length) {
    return false;
  }
  return check(actual, expected, keys);
}
function looseKeys(actual, expected, keys, check) {
  if (keys.length == expected.length) return false;
  return check(actual, expected, keys) || expected;
}
var checks = [() => true, () => 0];
for (var check of checks) {
  console.log(
    sameKeys(1, [1, 2], ["a", "b"], check),
    sameKeys(1, [1], ["a", "b"], check),
    looseKeys(1, { length: "2" }, ["a", "b"], check),
    looseKeys(1, [1], ["a", "b"], check)
  );
}
```

## prints {"mode":"minify"}: code

```
function sameKeys(actual,expected,keys,check){if(keys.length!==expected.length){return false}return check(actual,expected,keys)}function looseKeys(actual,expected,keys,check){if(keys.length==expected.length)return false;return check(actual,expected,keys)||expected}var checks=[()=>true,()=>0];for(var check of checks){console.log(sameKeys(1,[1,2],["a","b"],check),sameKeys(1,[1],["a","b"],check),looseKeys(1,{length:"2"},["a","b"],check),looseKeys(1,[1],["a","b"],check))}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function sameKeys(actual,expected,keys,check){return keys.length===expected.length&&check(actual,expected,keys)}function looseKeys(actual,expected,keys,check){return keys.length==expected.length?!1:check(actual,expected,keys)||expected}var checks=[()=>!0,()=>0];for(var check of checks)console.log(sameKeys(1,[1,2],["a","b"],check),sameKeys(1,[1],["a","b"],check),looseKeys(1,{length:"2"},["a","b"],check),looseKeys(1,[1],["a","b"],check));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function sameKeys(actual,expected,keys,check){return keys.length===expected.length&&check(actual,expected,keys)}function looseKeys(actual,expected,keys,check){return keys.length==expected.length?!1:check(actual,expected,keys)||expected}var checks=[()=>!0,()=>0];for(var check of checks)console.log(sameKeys(1,[1,2],[`a`,`b`],check),sameKeys(1,[1],[`a`,`b`],check),looseKeys(1,{length:`2`},[`a`,`b`],check),looseKeys(1,[1],[`a`,`b`],check));
```

## prints {"mode":"copy"}: code

```
function sameKeys(actual, expected, keys, check) {
	if (keys.length !== expected.length) {
		return false;
	}
	return check(actual, expected, keys);
}
function looseKeys(actual, expected, keys, check) {
	if (keys.length == expected.length) return false;
	return check(actual, expected, keys) || expected;
}
var checks = [() => true, () => 0];
for (var check of checks) {
	console.log(
		sameKeys(1, [1, 2], ["a", "b"], check),
		sameKeys(1, [1], ["a", "b"], check),
		looseKeys(1, { length: "2" }, ["a", "b"], check),
		looseKeys(1, [1], ["a", "b"], check)
	);
}

```
