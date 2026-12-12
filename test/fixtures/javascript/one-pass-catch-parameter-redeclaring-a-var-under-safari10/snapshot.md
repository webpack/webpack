## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] var[21,24] name[25,30] =[31,32] num[33,34] ;[34,35] try[37,40] {[41,42] throw[45,50] string[51,59|52,58]="thrown" ;[59,60] }[62,63] catch[64,69] ([70,71] name[71,76] )[76,77] {[78,79] name[82,89] .[89,90] name[90,93] ([93,94] name[94,99] )[99,100] ;[100,101] }[103,104] return[106,112] name[113,118] ;[118,119] }[120,121] name[122,129] .[129,130] name[130,133] ([133,134] name[134,140] ([140,141] )[141,142] )[142,143] ;[143,144] end=145
```

## parses: tree

```
Program[0,145] sourceType="module"
  body[0]: FunctionDeclaration[0,121]
    id: Identifier[9,15] name="caught"
    body: BlockStatement[18,121]
      body[0]: VariableDeclaration[21,35] kind="var"
        declarations: VariableDeclarator[25,34]
          id: Identifier[25,30] name="error"
          init: Literal[33,34] value=5 raw="5"
      body[1]: TryStatement[37,104]
        block: BlockStatement[41,63]
          body: ThrowStatement[45,60]
            argument: Literal[51,59] value="thrown" raw="\"thrown\""
        handler: CatchClause[64,104]
          param: Identifier[71,76] name="error"
          body: BlockStatement[78,104]
            body: ExpressionStatement[82,101]
              expression: CallExpression[82,100]
                callee: MemberExpression[82,93]
                  object: Identifier[82,89] name="console"
                  property: Identifier[90,93] name="log"
                arguments: Identifier[94,99] name="error"
      body[2]: ReturnStatement[106,119]
        argument: Identifier[113,118] name="error"
  body[1]: ExpressionStatement[122,144]
    expression: CallExpression[122,143]
      callee: MemberExpression[122,133]
        object: Identifier[122,129] name="console"
        property: Identifier[130,133] name="log"
      arguments: CallExpression[134,142]
        callee: Identifier[134,140] name="caught"
```

## prints {"mode":"beautify"}: code

```
function caught() {
  var error = 5;
  try {
    throw "thrown";
  } catch (error) {
    console.log(error);
  }
  return error;
}
console.log(caught());
```

## prints {"mode":"minify"}: code

```
function caught(){var error=5;try{throw"thrown"}catch(error){console.log(error)}return error}console.log(caught());
```

## prints {"mode":"minify","compress":{},"mangle":{"safari10":true}}: code

```
function caught(){var r=5;try{throw"thrown"}catch(r){console.log(r)}return r}console.log(caught());
```

## prints {"mode":"copy"}: code

```
function caught() {
	var error = 5;
	try {
		throw "thrown";
	} catch (error) {
		console.log(error);
	}
	return error;
}
console.log(caught());

```
