## blanks: code

```
function add(a        , b        )         {
	return a + b;
}
function optional(a         , b         = 1, ...rest          )       {}
function destructured({ x, y }                          , [z]           = [])         {
	return x + y + z;
}
const expression = function named(value         )                  {
	return typeof value === "string";
};
async function load(url        )                    {
	return fetch(url);
}
function* generate()                                   {
	yield 1;
}

```

## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,14] ,[22,23] name[24,25] )[33,34] {[43,44] return[46,52] name[53,54] +/-[55,56] name[57,58] ;[58,59] }[60,61] function[62,70] name[71,79] ([79,80] name[80,81] ,[90,91] name[92,93] =[102,103] num[104,105] ,[105,106] ...[107,110] name[110,114] )[124,125] {[132,133] }[133,134] function[135,143] name[144,156] ([156,157] {[157,158] name[159,160] ,[160,161] name[162,163] }[164,165] ,[191,192] [[193,194] name[194,195] ][195,196] =[207,208] [[209,210] ][210,211] )[211,212] {[221,222] return[224,230] name[231,232] +/-[233,234] name[235,236] +/-[237,238] name[239,240] ;[240,241] }[242,243] const[244,249] name[250,260] =[261,262] function[263,271] name[272,277] ([277,278] name[278,283] )[292,293] {[311,312] return[314,320] typeof[321,327] name[328,333] ==/!=/===/!==[334,337] string[338,346|339,345]="string" ;[346,347] }[348,349] ;[349,350] name[351,356] function[357,365] name[366,370] ([370,371] name[371,374] )[382,383] {[403,404] return[406,412] name[413,418] ([418,419] name[419,422] )[422,423] ;[423,424] }[425,426] function[427,435] *[435,436] name[437,445] ([445,446] )[446,447] {[482,483] name[485,490] num[491,492] ;[492,493] }[494,495] end=496
```

## parses: tree

```
Program[0,496] sourceType="module"
  body[0]: FunctionDeclaration[0,61]
    id: Identifier[9,12] name="add"
    params[0]: Identifier[13,14] name="a"
    params[1]: Identifier[24,25] name="b"
    body: BlockStatement[43,61]
      body: ReturnStatement[46,59]
        argument: BinaryExpression[53,58] operator="+"
          left: Identifier[53,54] name="a"
          right: Identifier[57,58] name="b"
  body[1]: FunctionDeclaration[62,134]
    id: Identifier[71,79] name="optional"
    params[0]: Identifier[80,81] name="a"
    params[1]: AssignmentPattern[92,105]
      left: Identifier[92,93] name="b"
      right: Literal[104,105] value=1 raw="1"
    params[2]: RestElement[107,114]
      argument: Identifier[110,114] name="rest"
    body: BlockStatement[132,134]
  body[2]: FunctionDeclaration[135,243]
    id: Identifier[144,156] name="destructured"
    params[0]: ObjectPattern[157,165]
      properties[0]: Property[159,160] shorthand kind="init"
        key: Identifier[159,160] name="x"
        value: Identifier[159,160] name="x"
      properties[1]: Property[162,163] shorthand kind="init"
        key: Identifier[162,163] name="y"
        value: Identifier[162,163] name="y"
    params[1]: AssignmentPattern[193,211]
      left: ArrayPattern[193,196]
        elements: Identifier[194,195] name="z"
      right: ArrayExpression[209,211]
    body: BlockStatement[221,243]
      body: ReturnStatement[224,241]
        argument: BinaryExpression[231,240] operator="+"
          left: BinaryExpression[231,236] operator="+"
            left: Identifier[231,232] name="x"
            right: Identifier[235,236] name="y"
          right: Identifier[239,240] name="z"
  body[3]: VariableDeclaration[244,350] kind="const"
    declarations: VariableDeclarator[250,349]
      id: Identifier[250,260] name="expression"
      init: FunctionExpression[263,349]
        id: Identifier[272,277] name="named"
        params: Identifier[278,283] name="value"
        body: BlockStatement[311,349]
          body: ReturnStatement[314,347]
            argument: BinaryExpression[321,346] operator="==="
              left: UnaryExpression[321,333] prefix operator="typeof"
                argument: Identifier[328,333] name="value"
              right: Literal[338,346] value="string" raw="\"string\""
  body[4]: FunctionDeclaration[351,426] async
    id: Identifier[366,370] name="load"
    params: Identifier[371,374] name="url"
    body: BlockStatement[403,426]
      body: ReturnStatement[406,424]
        argument: CallExpression[413,423]
          callee: Identifier[413,418] name="fetch"
          arguments: Identifier[419,422] name="url"
  body[5]: FunctionDeclaration[427,495] generator
    id: Identifier[437,445] name="generate"
    body: BlockStatement[482,495]
      body: ExpressionStatement[485,493]
        expression: YieldExpression[485,492]
          argument: Literal[491,492] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function add(a, b) {
  return a + b;
}
function optional(a, b = 1, ...rest) {}
function destructured({ x, y }, [z] = []) {
  return x + y + z;
}
const expression = function named(value) {
  return typeof value === "string";
};
async function load(url) {
  return fetch(url);
}
function* generate() {
  yield 1;
}
```

## prints {"mode":"minify"}: code

```
function add(a,b){return a+b}function optional(a,b=1,...rest){}function destructured({x,y},[z]=[]){return x+y+z}const expression=function named(value){return typeof value==="string"};async function load(url){return fetch(url)}function*generate(){yield 1}
```

## prints {"mode":"copy"}: code

```
function add(a        , b        )         {
	return a + b;
}
function optional(a         , b         = 1, ...rest          )       {}
function destructured({ x, y }                          , [z]           = [])         {
	return x + y + z;
}
const expression = function named(value         )                  {
	return typeof value === "string";
};
async function load(url        )                    {
	return fetch(url);
}
function* generate()                                   {
	yield 1;
}

```
