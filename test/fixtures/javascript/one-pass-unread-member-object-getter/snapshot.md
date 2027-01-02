## tokenizes: tokens

```
name[0,6] .[6,7] name[7,21] ([21,22] name[22,28] .[28,29] name[29,38] ,[38,39] string[40,48|41,47]="answer" ,[48,49] {[50,51] name[53,56] ([56,57] )[57,58] {[59,60] name[63,70] .[70,71] name[71,74] ([74,75] string[75,90|76,89]="object getter" )[90,91] ;[91,92] return[95,101] num[102,103] ;[103,104] }[106,107] }[108,109] )[109,110] ;[110,111] comment[112,158|114,156|112,114]/* function[159,167] name[168,171] ([171,172] )[172,173] {[174,175] name[177,184] .[184,185] name[185,188] ([188,189] string[189,194|190,193]="key" )[194,195] ;[195,196] return[198,204] string[205,213|206,212]="answer" ;[213,214] }[215,216] ([217,218] {[218,219] name[220,221] :[221,222] num[223,224] }[225,226] )[226,227] [[227,228] name[228,231] ([231,232] )[232,233] ][233,234] ;[234,235] [[236,237] num[237,238] ,[238,239] num[240,241] ][241,242] [[242,243] name[243,246] ([246,247] )[247,248] ][248,249] ;[249,250] end=251
```

## parses: tree

```
Program[0,251] sourceType="module"
  body[0]: ExpressionStatement[0,111]
    expression: CallExpression[0,110]
      callee: MemberExpression[0,21]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,21] name="defineProperty"
      arguments[0]: MemberExpression[22,38]
        object: Identifier[22,28] name="Object"
        property: Identifier[29,38] name="prototype"
      arguments[1]: Literal[40,48] value="answer" raw="\"answer\""
      arguments[2]: ObjectExpression[50,109]
        properties: Property[53,107] method kind="init"
          key: Identifier[53,56] name="get"
          value: FunctionExpression[56,107]
            body: BlockStatement[59,107]
              body[0]: ExpressionStatement[63,92]
                expression: CallExpression[63,91]
                  callee: MemberExpression[63,74]
                    object: Identifier[63,70] name="console"
                    property: Identifier[71,74] name="log"
                  arguments: Literal[75,90] value="object getter" raw="\"object getter\""
              body[1]: ReturnStatement[95,104]
                argument: Literal[102,103] value=1 raw="1"
  body[1]: FunctionDeclaration[159,216]
    id: Identifier[168,171] name="key"
    body: BlockStatement[174,216]
      body[0]: ExpressionStatement[177,196]
        expression: CallExpression[177,195]
          callee: MemberExpression[177,188]
            object: Identifier[177,184] name="console"
            property: Identifier[185,188] name="log"
          arguments: Literal[189,194] value="key" raw="\"key\""
      body[1]: ReturnStatement[198,214]
        argument: Literal[205,213] value="answer" raw="\"answer\""
  body[2]: ExpressionStatement[217,235]
    expression: MemberExpression[217,234] computed
      object: ObjectExpression[218,226]
        properties: Property[220,224] kind="init"
          key: Identifier[220,221] name="a"
          value: Literal[223,224] value=1 raw="1"
      property: CallExpression[228,233]
        callee: Identifier[228,231] name="key"
  body[3]: ExpressionStatement[236,250]
    expression: MemberExpression[236,249] computed
      object: ArrayExpression[236,242]
        elements[0]: Literal[237,238] value=1 raw="1"
        elements[1]: Literal[240,241] value=2 raw="2"
      property: CallExpression[243,248]
        callee: Identifier[243,246] name="key"
```

## prints {"mode":"beautify"}: code

```
Object.defineProperty(
  Object.prototype,
  "answer",
  {
    get() {
      console.log("object getter");
      return 1;
    },
  }
);
function key() {
  console.log("key");
  return "answer";
}
({ a: 1 })[key()];
[1, 2][key()];
```

## prints {"mode":"minify"}: code

```
Object.defineProperty(Object.prototype,"answer",{get(){console.log("object getter");return 1}});function key(){console.log("key");return"answer"}({a:1})[key()];[1,2][key()];
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function key(){return console.log("key"),"answer"}Object.defineProperty(Object.prototype,"answer",{get:()=>(console.log("object getter"),1)}),{a:1}[key()],[1,2][key()];
```

## prints {"mode":"minify","compress":{"pureGetters":false},"mangle":false}: code

```
function key(){return console.log("key"),"answer"}Object.defineProperty(Object.prototype,"answer",{get:()=>(console.log("object getter"),1)}),{a:1}[key()],[1,2][key()];
```

## prints {"mode":"minify","compress":{"pristineGlobals":false},"mangle":false}: code

```
function key(){return console.log("key"),"answer"}Object.defineProperty(Object.prototype,"answer",{get:()=>(console.log("object getter"),1)}),{a:1}[key()],[1,2][key()];
```

## prints {"mode":"minify","compress":{"pureGetters":true},"mangle":false}: code

```
function key(){return console.log("key"),"answer"}Object.defineProperty(Object.prototype,"answer",{get:()=>(console.log("object getter"),1)}),{a:1}[key()],[1,2][key()];
```

## prints {"mode":"copy"}: code

```
Object.defineProperty(Object.prototype, "answer", {
	get() {
		console.log("object getter");
		return 1;
	}
});
/**
 * @returns {string} the inherited key
 */
function key() {
	console.log("key");
	return "answer";
}
({ a: 1 })[key()];
[1, 2][key()];

```
