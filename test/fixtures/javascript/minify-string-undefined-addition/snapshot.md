## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,16] )[16,17] {[18,19] try[21,24] {[25,26] throw[29,34] string[35,42|36,41]="Stuff" ;[42,43] }[45,46] catch[47,52] ([53,54] name[54,63] )[63,64] {[65,66] name[69,76] .[76,77] name[77,80] ([80,81] string[81,91|82,90]="caught: " +/-[92,93] name[94,103] )[103,104] ;[104,105] }[107,108] name[110,117] .[117,118] name[118,121] ([121,122] string[122,137|123,136]="undefined is " +/-[138,139] name[140,149] )[149,150] ;[150,151] return[153,159] name[160,165] ==/!=/===/!==[166,169] name[170,179] ;[179,180] }[181,182] name[183,190] .[190,191] name[191,194] ([194,195] name[195,196] ([196,197] )[197,198] ,[198,199] name[200,201] ([201,202] num[202,203] )[203,204] )[204,205] ;[205,206] end=207
```

## parses: tree

```
Program[0,207] sourceType="module"
  body[0]: FunctionDeclaration[0,182]
    id: Identifier[9,10] name="a"
    params: Identifier[11,16] name="value"
    body: BlockStatement[18,182]
      body[0]: TryStatement[21,108]
        block: BlockStatement[25,46]
          body: ThrowStatement[29,43]
            argument: Literal[35,42] value="Stuff" raw="\"Stuff\""
        handler: CatchClause[47,108]
          param: Identifier[54,63] name="undefined"
          body: BlockStatement[65,108]
            body: ExpressionStatement[69,105]
              expression: CallExpression[69,104]
                callee: MemberExpression[69,80]
                  object: Identifier[69,76] name="console"
                  property: Identifier[77,80] name="log"
                arguments: BinaryExpression[81,103] operator="+"
                  left: Literal[81,91] value="caught: " raw="\"caught: \""
                  right: Identifier[94,103] name="undefined"
      body[1]: ExpressionStatement[110,151]
        expression: CallExpression[110,150]
          callee: MemberExpression[110,121]
            object: Identifier[110,117] name="console"
            property: Identifier[118,121] name="log"
          arguments: BinaryExpression[122,149] operator="+"
            left: Literal[122,137] value="undefined is " raw="\"undefined is \""
            right: Identifier[140,149] name="undefined"
      body[2]: ReturnStatement[153,180]
        argument: BinaryExpression[160,179] operator="==="
          left: Identifier[160,165] name="value"
          right: Identifier[170,179] name="undefined"
  body[1]: ExpressionStatement[183,206]
    expression: CallExpression[183,205]
      callee: MemberExpression[183,194]
        object: Identifier[183,190] name="console"
        property: Identifier[191,194] name="log"
      arguments[0]: CallExpression[195,198]
        callee: Identifier[195,196] name="a"
      arguments[1]: CallExpression[200,204]
        callee: Identifier[200,201] name="a"
        arguments: Literal[202,203] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function a(value) {
  try {
    throw "Stuff";
  } catch (undefined) {
    console.log("caught: " + undefined);
  }
  console.log("undefined is " + undefined);
  return value === undefined;
}
console.log(a(), a(1));
```

## prints {"mode":"minify"}: code

```
function a(value){try{throw"Stuff"}catch(undefined){console.log("caught: "+undefined)}console.log("undefined is "+undefined);return value===undefined}console.log(a(),a(1));
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":false,"ecma":2020}: code

```
function a(n){try{throw`Stuff`}catch(n){console.log(`caught: `+n)}return console.log(`undefined is undefined`),n===void 0}console.log(a(),a(1));
```

## prints {"mode":"minify","compress":{"evaluate":false},"mangle":false,"module":false,"ecma":2020}: code

```
function a(value){try{throw`Stuff`}catch(undefined){console.log(`caught: `+undefined)}return console.log(`undefined is undefined`),value===void 0}console.log(a(),a(1));
```

## prints {"mode":"copy"}: code

```
function a(value) {
	try {
		throw "Stuff";
	} catch (undefined) {
		console.log("caught: " + undefined);
	}
	console.log("undefined is " + undefined);
	return value === undefined;
}
console.log(a(), a(1));

```
