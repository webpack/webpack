## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] var[18,21] name[22,37] =[38,39] name[40,46] .[46,47] name[47,53] ([53,54] null[54,58] ,[58,59] {[60,61] name[62,67] :[67,68] {[69,70] name[71,74] :[74,75] name[76,80] }[81,82] }[83,84] )[84,85] ,[85,86] name[89,94] =[95,96] name[97,112] .[112,113] name[113,118] ,[118,119] name[122,126] =[127,128] name[129,144] .[144,145] name[145,149] ;[149,150] function[152,160] name[161,165] ([165,166] )[166,167] {[168,169] return[172,178] name[179,183] ;[183,184] }[186,187] return[189,195] [[196,197] name[197,202] ,[202,203] name[204,208] ][208,209] ;[209,210] }[211,212] name[213,220] .[220,221] name[221,224] ([224,225] name[225,228] ([228,229] )[229,230] ,[230,231] name[232,235] ([235,236] )[236,237] )[237,238] ;[238,239] end=240
```

## parses: tree

```
Program[0,240] sourceType="module"
  body[0]: FunctionDeclaration[0,212]
    id: Identifier[9,12] name="run"
    body: BlockStatement[15,212]
      body[0]: VariableDeclaration[18,150] kind="var"
        declarations[0]: VariableDeclarator[22,85]
          id: Identifier[22,37] name="temporaryResult"
          init: CallExpression[40,85]
            callee: MemberExpression[40,53]
              object: Identifier[40,46] name="Object"
              property: Identifier[47,53] name="create"
            arguments[0]: Literal[54,58] raw="null"
            arguments[1]: ObjectExpression[60,84]
              properties: Property[62,82] kind="init"
                key: Identifier[62,67] name="first"
                value: ObjectExpression[69,82]
                  properties: Property[71,80] kind="init"
                    key: Identifier[71,74] name="get"
                    value: Identifier[76,80] name="read"
        declarations[1]: VariableDeclarator[89,118]
          id: Identifier[89,94] name="first"
          init: MemberExpression[97,118]
            object: Identifier[97,112] name="temporaryResult"
            property: Identifier[113,118] name="first"
        declarations[2]: VariableDeclarator[122,149]
          id: Identifier[122,126] name="last"
          init: MemberExpression[129,149]
            object: Identifier[129,144] name="temporaryResult"
            property: Identifier[145,149] name="last"
      body[1]: FunctionDeclaration[152,187]
        id: Identifier[161,165] name="read"
        body: BlockStatement[168,187]
          body: ReturnStatement[172,184]
            argument: Identifier[179,183] name="last"
      body[2]: ReturnStatement[189,210]
        argument: ArrayExpression[196,209]
          elements[0]: Identifier[197,202] name="first"
          elements[1]: Identifier[204,208] name="last"
  body[1]: ExpressionStatement[213,239]
    expression: CallExpression[213,238]
      callee: MemberExpression[213,224]
        object: Identifier[213,220] name="console"
        property: Identifier[221,224] name="log"
      arguments[0]: CallExpression[225,230]
        callee: Identifier[225,228] name="run"
      arguments[1]: CallExpression[232,237]
        callee: Identifier[232,235] name="run"
```

## prints {"mode":"beautify"}: code

```
function run() {
  var temporaryResult = Object.create(null, { first: { get: read } }),
  first = temporaryResult.first,
  last = temporaryResult.last;
  function read() {
    return last;
  }
  return [first, last];
}
console.log(run(), run());
```

## prints {"mode":"minify"}: code

```
function run(){var temporaryResult=Object.create(null,{first:{get:read}}),first=temporaryResult.first,last=temporaryResult.last;function read(){return last}return[first,last]}console.log(run(),run());
```

## prints {"mode":"minify","compress":true,"mangle":false,"module":false}: code

```
function run(){var temporaryResult=Object.create(null,{first:{get:function(){return last}}}),first=temporaryResult.first,last=temporaryResult.last;return[first,last]}console.log(run(),run());
```

## prints {"mode":"copy"}: code

```
function run() {
	var temporaryResult = Object.create(null, { first: { get: read } }),
		first = temporaryResult.first,
		last = temporaryResult.last;
	function read() {
		return last;
	}
	return [first, last];
}
console.log(run(), run());

```
