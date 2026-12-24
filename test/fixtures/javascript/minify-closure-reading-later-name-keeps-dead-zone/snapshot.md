## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,20] )[20,21] {[22,23] const[25,30] name[31,38] =[39,40] name[41,46] .[46,47] name[47,50] ([50,51] ([51,52] )[52,53] =>[54,56] name[57,62] )[62,63] ;[63,64] const[66,71] name[72,77] =[78,79] string[80,87|81,86]="Total" ;[87,88] function[90,98] name[99,107] ([107,108] )[108,109] {[110,111] return[114,120] name[121,126] +/-[127,128] name[129,136] ;[136,137] }[139,140] return[142,148] name[149,157] ;[157,158] }[159,160] function[161,169] name[170,175] ([175,176] name[176,181] )[181,182] {[183,184] const[186,191] name[192,199] =[200,201] name[202,207] .[207,208] name[208,211] ([211,212] ([212,213] )[213,214] =>[215,217] name[218,226] ([226,227] )[227,228] )[228,229] ;[229,230] const[232,237] name[238,243] =[244,245] string[246,253|247,252]="Total" ;[253,254] function[256,264] name[265,273] ([273,274] )[274,275] {[276,277] return[280,286] name[287,292] ;[292,293] }[295,296] return[298,304] name[305,312] ;[312,313] }[314,315] function[316,324] name[325,332] ([332,333] name[333,338] )[338,339] {[340,341] const[343,348] name[349,353] =[354,355] ([356,357] )[357,358] =>[359,361] name[362,370] ([370,371] )[371,372] ;[372,373] const[375,380] name[381,388] =[389,390] name[391,396] .[396,397] name[397,400] ([400,401] name[401,405] )[405,406] ;[406,407] const[409,414] name[415,420] =[421,422] string[423,430|424,429]="Total" ;[430,431] function[433,441] name[442,450] ([450,451] )[451,452] {[453,454] return[457,463] name[464,469] ;[469,470] }[472,473] return[475,481] name[482,489] ;[489,490] }[491,492] end=493
```

## parses: tree

```
Program[0,493] sourceType="module"
  body[0]: FunctionDeclaration[0,160]
    id: Identifier[9,14] name="reads"
    params: Identifier[15,20] name="items"
    body: BlockStatement[22,160]
      body[0]: VariableDeclaration[25,64] kind="const"
        declarations: VariableDeclarator[31,63]
          id: Identifier[31,38] name="doubled"
          init: CallExpression[41,63]
            callee: MemberExpression[41,50]
              object: Identifier[41,46] name="items"
              property: Identifier[47,50] name="map"
            arguments: ArrowFunctionExpression[51,62] expression
              body: Identifier[57,62] name="label"
      body[1]: VariableDeclaration[66,88] kind="const"
        declarations: VariableDeclarator[72,87]
          id: Identifier[72,77] name="label"
          init: Literal[80,87] value="Total" raw="\"Total\""
      body[2]: FunctionDeclaration[90,140]
        id: Identifier[99,107] name="describe"
        body: BlockStatement[110,140]
          body: ReturnStatement[114,137]
            argument: BinaryExpression[121,136] operator="+"
              left: Identifier[121,126] name="label"
              right: Identifier[129,136] name="doubled"
      body[3]: ReturnStatement[142,158]
        argument: Identifier[149,157] name="describe"
  body[1]: FunctionDeclaration[161,315]
    id: Identifier[170,175] name="calls"
    params: Identifier[176,181] name="items"
    body: BlockStatement[183,315]
      body[0]: VariableDeclaration[186,230] kind="const"
        declarations: VariableDeclarator[192,229]
          id: Identifier[192,199] name="doubled"
          init: CallExpression[202,229]
            callee: MemberExpression[202,211]
              object: Identifier[202,207] name="items"
              property: Identifier[208,211] name="map"
            arguments: ArrowFunctionExpression[212,228] expression
              body: CallExpression[218,228]
                callee: Identifier[218,226] name="describe"
      body[1]: VariableDeclaration[232,254] kind="const"
        declarations: VariableDeclarator[238,253]
          id: Identifier[238,243] name="label"
          init: Literal[246,253] value="Total" raw="\"Total\""
      body[2]: FunctionDeclaration[256,296]
        id: Identifier[265,273] name="describe"
        body: BlockStatement[276,296]
          body: ReturnStatement[280,293]
            argument: Identifier[287,292] name="label"
      body[3]: ReturnStatement[298,313]
        argument: Identifier[305,312] name="doubled"
  body[2]: FunctionDeclaration[316,492]
    id: Identifier[325,332] name="aliases"
    params: Identifier[333,338] name="items"
    body: BlockStatement[340,492]
      body[0]: VariableDeclaration[343,373] kind="const"
        declarations: VariableDeclarator[349,372]
          id: Identifier[349,353] name="call"
          init: ArrowFunctionExpression[356,372] expression
            body: CallExpression[362,372]
              callee: Identifier[362,370] name="describe"
      body[1]: VariableDeclaration[375,407] kind="const"
        declarations: VariableDeclarator[381,406]
          id: Identifier[381,388] name="doubled"
          init: CallExpression[391,406]
            callee: MemberExpression[391,400]
              object: Identifier[391,396] name="items"
              property: Identifier[397,400] name="map"
            arguments: Identifier[401,405] name="call"
      body[2]: VariableDeclaration[409,431] kind="const"
        declarations: VariableDeclarator[415,430]
          id: Identifier[415,420] name="label"
          init: Literal[423,430] value="Total" raw="\"Total\""
      body[3]: FunctionDeclaration[433,473]
        id: Identifier[442,450] name="describe"
        body: BlockStatement[453,473]
          body: ReturnStatement[457,470]
            argument: Identifier[464,469] name="label"
      body[4]: ReturnStatement[475,490]
        argument: Identifier[482,489] name="doubled"
```

## prints {"mode":"beautify"}: code

```
function reads(items) {
  const doubled = items.map(() => label);
  const label = "Total";
  function describe() {
    return label + doubled;
  }
  return describe;
}
function calls(items) {
  const doubled = items.map(() => describe());
  const label = "Total";
  function describe() {
    return label;
  }
  return doubled;
}
function aliases(items) {
  const call = () => describe();
  const doubled = items.map(call);
  const label = "Total";
  function describe() {
    return label;
  }
  return doubled;
}
```

## prints {"mode":"minify"}: code

```
function reads(items){const doubled=items.map(()=>label);const label="Total";function describe(){return label+doubled}return describe}function calls(items){const doubled=items.map(()=>describe());const label="Total";function describe(){return label}return doubled}function aliases(items){const call=()=>describe();const doubled=items.map(call);const label="Total";function describe(){return label}return doubled}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function reads(items){let doubled=items.map(()=>label),label="Total";return function(){return label+doubled}}function calls(items){let doubled=items.map(()=>label),label="Total";return doubled}function aliases(items){let doubled=items.map(()=>label),label="Total";return doubled}
```

## prints {"mode":"copy"}: code

```
function reads(items) {
	const doubled = items.map(() => label);
	const label = "Total";
	function describe() {
		return label + doubled;
	}
	return describe;
}
function calls(items) {
	const doubled = items.map(() => describe());
	const label = "Total";
	function describe() {
		return label;
	}
	return doubled;
}
function aliases(items) {
	const call = () => describe();
	const doubled = items.map(call);
	const label = "Total";
	function describe() {
		return label;
	}
	return doubled;
}

```
