## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] const[16,21] name[22,28] =[29,30] name[31,41] .[41,42] name[42,49] ||[50,52] {[53,54] }[54,55] ;[55,56] function[58,66] name[67,71] ([71,72] )[72,73] {[74,75] return[78,84] name[85,91] ;[91,92] }[94,95] const[97,102] name[103,109] =[110,111] name[112,116] ([116,117] )[117,118] ;[118,119] function[121,129] name[130,138] ([138,139] )[139,140] {[141,142] return[145,151] string[152,159|153,158]="error" in[160,162] name[163,169] ;[169,170] }[172,173] name[175,182] .[182,183] name[183,186] ([186,187] string[187,203|188,202]="supports error" ,[203,204] name[205,213] ([213,214] )[214,215] )[215,216] ;[216,217] }[218,219] )[219,220] ([220,221] )[221,222] ;[222,223] end=224
```

## parses: tree

```
Program[0,224] sourceType="module"
  body: ExpressionStatement[0,223]
    expression: CallExpression[0,222]
      callee: FunctionExpression[1,219]
        body: BlockStatement[13,219]
          body[0]: VariableDeclaration[16,56] kind="const"
            declarations: VariableDeclarator[22,55]
              id: Identifier[22,28] name="source"
              init: LogicalExpression[31,55] operator="||"
                left: MemberExpression[31,49]
                  object: Identifier[31,41] name="globalThis"
                  property: Identifier[42,49] name="console"
                right: ObjectExpression[53,55]
          body[1]: FunctionDeclaration[58,95]
            id: Identifier[67,71] name="read"
            body: BlockStatement[74,95]
              body: ReturnStatement[78,92]
                argument: Identifier[85,91] name="source"
          body[2]: VariableDeclaration[97,119] kind="const"
            declarations: VariableDeclarator[103,118]
              id: Identifier[103,109] name="target"
              init: CallExpression[112,118]
                callee: Identifier[112,116] name="read"
          body[3]: FunctionDeclaration[121,173]
            id: Identifier[130,138] name="supports"
            body: BlockStatement[141,173]
              body: ReturnStatement[145,170]
                argument: BinaryExpression[152,169] operator="in"
                  left: Literal[152,159] value="error" raw="\"error\""
                  right: Identifier[163,169] name="target"
          body[4]: ExpressionStatement[175,217]
            expression: CallExpression[175,216]
              callee: MemberExpression[175,186]
                object: Identifier[175,182] name="console"
                property: Identifier[183,186] name="log"
              arguments[0]: Literal[187,203] value="supports error" raw="\"supports error\""
              arguments[1]: CallExpression[205,215]
                callee: Identifier[205,213] name="supports"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    const source = globalThis.console || {};
    function read() {
      return source;
    }
    const target = read();
    function supports() {
      return "error" in target;
    }
    console.log("supports error", supports());
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){const source=globalThis.console||{};function read(){return source}const target=read();function supports(){return"error"in target}console.log("supports error",supports())})();
```

## prints {"mode":"minify","compress":true,"mangle":true,"module":false}: code

```
{let o=globalThis.console||{};console.log("supports error","error"in o)}
```

## prints {"mode":"copy"}: code

```
(function () {
	const source = globalThis.console || {};
	function read() {
		return source;
	}
	const target = read();
	function supports() {
		return "error" in target;
	}
	console.log("supports error", supports());
})();

```
