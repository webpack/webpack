## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,23] )[23,24] {[25,26] return[28,34] name[35,40] ;[40,41] }[42,43] function[44,52] name[53,59] ([59,60] )[60,61] {[62,63] name[65,72] .[72,73] name[73,76] ([76,77] string[77,85|78,84]="called" )[85,86] ;[86,87] }[88,89] ([90,91] comment[91,106|93,104|91,93]/* name[107,115] ([115,116] name[116,122] )[122,123] )[123,124] ([124,125] )[125,126] ;[126,127] ([128,129] comment[129,144|131,142|129,131]/* name[145,153] ?.[153,155] ([155,156] name[156,162] )[162,163] )[163,164] ([164,165] )[165,166] ;[166,167] name[168,171] name[172,177] =[178,179] null[180,184] ;[184,185] try[186,189] {[190,191] ([193,194] name[194,199] ?.[199,201] ([201,202] name[202,208] )[208,209] )[209,210] ([210,211] )[211,212] ;[212,213] }[214,215] catch[216,221] ([222,223] name[223,228] )[228,229] {[230,231] name[233,240] .[240,241] name[241,244] ([244,245] name[245,250] .[250,251] name[251,255] )[255,256] ;[256,257] }[258,259] end=260
```

## parses: tree

```
Program[0,260] sourceType="module"
  body[0]: FunctionDeclaration[0,43]
    id: Identifier[9,17] name="identity"
    params: Identifier[18,23] name="value"
    body: BlockStatement[25,43]
      body: ReturnStatement[28,41]
        argument: Identifier[35,40] name="value"
  body[1]: FunctionDeclaration[44,89]
    id: Identifier[53,59] name="invoke"
    body: BlockStatement[62,89]
      body: ExpressionStatement[65,87]
        expression: CallExpression[65,86]
          callee: MemberExpression[65,76]
            object: Identifier[65,72] name="console"
            property: Identifier[73,76] name="log"
          arguments: Literal[77,85] value="called" raw="\"called\""
  body[2]: ExpressionStatement[90,127]
    expression: CallExpression[90,126]
      callee: CallExpression[107,123]
        callee: Identifier[107,115] name="identity"
        arguments: Identifier[116,122] name="invoke"
  body[3]: ExpressionStatement[128,167]
    expression: CallExpression[128,166]
      callee: ChainExpression[145,163]
        expression: CallExpression[145,163] optional
          callee: Identifier[145,153] name="identity"
          arguments: Identifier[156,162] name="invoke"
  body[4]: VariableDeclaration[168,185] kind="let"
    declarations: VariableDeclarator[172,184]
      id: Identifier[172,177] name="maybe"
      init: Literal[180,184] raw="null"
  body[5]: TryStatement[186,259]
    block: BlockStatement[190,215]
      body: ExpressionStatement[193,213]
        expression: CallExpression[193,212]
          callee: ChainExpression[194,209]
            expression: CallExpression[194,209] optional
              callee: Identifier[194,199] name="maybe"
              arguments: Identifier[202,208] name="invoke"
    handler: CatchClause[216,259]
      param: Identifier[223,228] name="error"
      body: BlockStatement[230,259]
        body: ExpressionStatement[233,257]
          expression: CallExpression[233,256]
            callee: MemberExpression[233,244]
              object: Identifier[233,240] name="console"
              property: Identifier[241,244] name="log"
            arguments: MemberExpression[245,255]
              object: Identifier[245,250] name="error"
              property: Identifier[251,255] name="name"
```

## prints {"mode":"beautify"}: code

```
function identity(value) {
  return value;
}
function invoke() {
  console.log("called");
}
identity(invoke)();
(identity?.(invoke))();
let maybe = null;
try {
  (maybe?.(invoke))();
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
function identity(value){return value}function invoke(){console.log("called")}identity(invoke)();(identity?.(invoke))();let maybe=null;try{(maybe?.(invoke))()}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function invoke(){console.log("called")}invoke(),invoke();try{(null?.(invoke))()}catch(error){console.log(error.name)}
```

## prints {"mode":"copy"}: code

```
function identity(value) {
	return value;
}
function invoke() {
	console.log("called");
}
(/* @__PURE__ */ identity(invoke))();
(/* @__PURE__ */ identity?.(invoke))();
let maybe = null;
try {
	(maybe?.(invoke))();
} catch (error) {
	console.log(error.name);
}

```
