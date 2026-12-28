## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,20] ,[20,21] name[22,28] ,[28,29] name[30,38] )[38,39] {[40,41] return[43,49] name[50,58] ([58,59] name[59,64] )[64,65] +/-[66,67] name[68,74] ;[74,75] }[76,77] name[79,89] .[89,90] name[90,93] =[94,95] ([96,97] name[97,102] ,[102,103] name[104,113] )[113,114] =>[115,117] name[119,124] ([124,125] name[125,130] ,[130,131] name[132,142] .[142,143] name[143,149] ,[149,150] name[151,156] =>[157,159] name[160,169] ([169,170] name[170,175] )[175,176] )[176,177] ;[177,178] name[180,190] .[190,191] name[191,197] =[198,199] num[200,201] ;[201,202] name[203,210] .[210,211] name[211,214] ([214,215] name[215,225] .[225,226] name[226,229] ([229,230] num[230,231] ,[231,232] name[233,238] =>[239,241] name[242,247] *[248,249] num[250,251] )[251,252] )[252,253] ;[253,254] end=255
```

## parses: tree

```
Program[0,255] sourceType="module"
  body[0]: FunctionDeclaration[0,77]
    id: Identifier[9,14] name="apply"
    params[0]: Identifier[15,20] name="value"
    params[1]: Identifier[22,28] name="offset"
    params[2]: Identifier[30,38] name="callback"
    body: BlockStatement[40,77]
      body: ReturnStatement[43,75]
        argument: BinaryExpression[50,74] operator="+"
          left: CallExpression[50,65]
            callee: Identifier[50,58] name="callback"
            arguments: Identifier[59,64] name="value"
          right: Identifier[68,74] name="offset"
  body[1]: ExpressionStatement[79,178]
    expression: AssignmentExpression[79,177] operator="="
      left: MemberExpression[79,93]
        object: Identifier[79,89] name="globalThis"
        property: Identifier[90,93] name="run"
      right: ArrowFunctionExpression[96,177] expression
        params[0]: Identifier[97,102] name="value"
        params[1]: Identifier[104,113] name="transform"
        body: CallExpression[119,177]
          callee: Identifier[119,124] name="apply"
          arguments[0]: Identifier[125,130] name="value"
          arguments[1]: MemberExpression[132,149]
            object: Identifier[132,142] name="globalThis"
            property: Identifier[143,149] name="offset"
          arguments[2]: ArrowFunctionExpression[151,176] expression
            params: Identifier[151,156] name="value"
            body: CallExpression[160,176]
              callee: Identifier[160,169] name="transform"
              arguments: Identifier[170,175] name="value"
  body[2]: ExpressionStatement[180,202]
    expression: AssignmentExpression[180,201] operator="="
      left: MemberExpression[180,197]
        object: Identifier[180,190] name="globalThis"
        property: Identifier[191,197] name="offset"
      right: Literal[200,201] value=1 raw="1"
  body[3]: ExpressionStatement[203,254]
    expression: CallExpression[203,253]
      callee: MemberExpression[203,214]
        object: Identifier[203,210] name="console"
        property: Identifier[211,214] name="log"
      arguments: CallExpression[215,252]
        callee: MemberExpression[215,229]
          object: Identifier[215,225] name="globalThis"
          property: Identifier[226,229] name="run"
        arguments[0]: Literal[230,231] value=2 raw="2"
        arguments[1]: ArrowFunctionExpression[233,251] expression
          params: Identifier[233,238] name="value"
          body: BinaryExpression[242,251] operator="*"
            left: Identifier[242,247] name="value"
            right: Literal[250,251] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function apply(value, offset, callback) {
  return callback(value) + offset;
}

globalThis.run = (value, transform) => apply(
  value,
  globalThis.offset,
  (value) => transform(value)
);

globalThis.offset = 1;
console.log(globalThis.run(2, (value) => value * 2));
```

## prints {"mode":"minify"}: code

```
function apply(value,offset,callback){return callback(value)+offset}globalThis.run=(value,transform)=>apply(value,globalThis.offset,value=>transform(value));globalThis.offset=1;console.log(globalThis.run(2,value=>value*2));
```

## prints {"mode":"minify","compress":{},"mangle":false,"sourceType":"module"}: code

```
globalThis.run=(value,transform)=>function(value,offset){return transform(value)+offset}(value,globalThis.offset),globalThis.offset=1,console.log(globalThis.run(2,value=>value*2));
```

## prints {"mode":"minify","compress":{},"mangle":{},"sourceType":"module"}: code

```
globalThis.run=(e,o)=>function(l,a){return o(l)+a}(e,globalThis.offset),globalThis.offset=1,console.log(globalThis.run(2,l=>l*2));
```

## prints {"mode":"copy"}: code

```
function apply(value, offset, callback) {
	return callback(value) + offset;
}

globalThis.run = (value, transform) =>
	apply(value, globalThis.offset, value => transform(value));

globalThis.offset = 1;
console.log(globalThis.run(2, value => value * 2));

```
