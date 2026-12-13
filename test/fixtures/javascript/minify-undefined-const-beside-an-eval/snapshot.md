## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] const[19,24] name[25,32] =[33,34] void[35,39] num[40,41] ;[41,42] name[44,47] name[48,53] =[54,55] void[56,60] num[61,62] ;[62,63] return[65,71] name[72,76] ([76,77] string[77,95|78,94]="[missing, unset]" )[95,96] ;[96,97] }[98,99] name[100,107] .[107,108] name[108,111] ([111,112] name[112,116] ([116,117] )[117,118] )[118,119] ;[119,120] end=121
```

## parses: tree

```
Program[0,121] sourceType="module"
  body[0]: FunctionDeclaration[0,99]
    id: Identifier[9,13] name="read"
    body: BlockStatement[16,99]
      body[0]: VariableDeclaration[19,42] kind="const"
        declarations: VariableDeclarator[25,41]
          id: Identifier[25,32] name="missing"
          init: UnaryExpression[35,41] prefix operator="void"
            argument: Literal[40,41] value=0 raw="0"
      body[1]: VariableDeclaration[44,63] kind="let"
        declarations: VariableDeclarator[48,62]
          id: Identifier[48,53] name="unset"
          init: UnaryExpression[56,62] prefix operator="void"
            argument: Literal[61,62] value=0 raw="0"
      body[2]: ReturnStatement[65,97]
        argument: CallExpression[72,96]
          callee: Identifier[72,76] name="eval"
          arguments: Literal[77,95] value="[missing, unset]" raw="\"[missing, unset]\""
  body[1]: ExpressionStatement[100,120]
    expression: CallExpression[100,119]
      callee: MemberExpression[100,111]
        object: Identifier[100,107] name="console"
        property: Identifier[108,111] name="log"
      arguments: CallExpression[112,118]
        callee: Identifier[112,116] name="read"
```

## prints {"mode":"beautify"}: code

```
function read() {
  const missing = void 0;
  let unset = void 0;
  return eval("[missing, unset]");
}
console.log(read());
```

## prints {"mode":"minify"}: code

```
function read(){const missing=void 0;let unset=void 0;return eval("[missing, unset]")}console.log(read());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function read(){const missing=void 0;let unset;return eval("[missing, unset]")}console.log(read());
```

## prints {"mode":"copy"}: code

```
function read() {
	const missing = void 0;
	let unset = void 0;
	return eval("[missing, unset]");
}
console.log(read());

```
