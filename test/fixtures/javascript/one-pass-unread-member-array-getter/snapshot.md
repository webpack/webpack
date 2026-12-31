## tokenizes: tokens

```
name[0,6] .[6,7] name[7,21] ([21,22] name[22,27] .[27,28] name[28,37] ,[37,38] string[39,47|40,46]="answer" ,[47,48] {[49,50] name[52,55] ([55,56] )[56,57] {[58,59] name[62,69] .[69,70] name[70,73] ([73,74] string[74,88|75,87]="array getter" )[88,89] ;[89,90] return[93,99] num[100,101] ;[101,102] }[104,105] }[106,107] )[107,108] ;[108,109] comment[110,156|112,154|110,112]/* function[157,165] name[166,169] ([169,170] )[170,171] {[172,173] name[175,182] .[182,183] name[183,186] ([186,187] string[187,192|188,191]="key" )[192,193] ;[193,194] return[196,202] string[203,211|204,210]="answer" ;[211,212] }[213,214] [[215,216] num[216,217] ,[217,218] num[219,220] ][220,221] [[221,222] name[222,225] ([225,226] )[226,227] ][227,228] ;[228,229] end=230
```

## parses: tree

```
Program[0,230] sourceType="module"
  body[0]: ExpressionStatement[0,109]
    expression: CallExpression[0,108]
      callee: MemberExpression[0,21]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,21] name="defineProperty"
      arguments[0]: MemberExpression[22,37]
        object: Identifier[22,27] name="Array"
        property: Identifier[28,37] name="prototype"
      arguments[1]: Literal[39,47] value="answer" raw="\"answer\""
      arguments[2]: ObjectExpression[49,107]
        properties: Property[52,105] method kind="init"
          key: Identifier[52,55] name="get"
          value: FunctionExpression[55,105]
            body: BlockStatement[58,105]
              body[0]: ExpressionStatement[62,90]
                expression: CallExpression[62,89]
                  callee: MemberExpression[62,73]
                    object: Identifier[62,69] name="console"
                    property: Identifier[70,73] name="log"
                  arguments: Literal[74,88] value="array getter" raw="\"array getter\""
              body[1]: ReturnStatement[93,102]
                argument: Literal[100,101] value=1 raw="1"
  body[1]: FunctionDeclaration[157,214]
    id: Identifier[166,169] name="key"
    body: BlockStatement[172,214]
      body[0]: ExpressionStatement[175,194]
        expression: CallExpression[175,193]
          callee: MemberExpression[175,186]
            object: Identifier[175,182] name="console"
            property: Identifier[183,186] name="log"
          arguments: Literal[187,192] value="key" raw="\"key\""
      body[1]: ReturnStatement[196,212]
        argument: Literal[203,211] value="answer" raw="\"answer\""
  body[2]: ExpressionStatement[215,229]
    expression: MemberExpression[215,228] computed
      object: ArrayExpression[215,221]
        elements[0]: Literal[216,217] value=1 raw="1"
        elements[1]: Literal[219,220] value=2 raw="2"
      property: CallExpression[222,227]
        callee: Identifier[222,225] name="key"
```

## prints {"mode":"beautify"}: code

```
Object.defineProperty(
  Array.prototype,
  "answer",
  {
    get() {
      console.log("array getter");
      return 1;
    },
  }
);
function key() {
  console.log("key");
  return "answer";
}
[1, 2][key()];
```

## prints {"mode":"minify"}: code

```
Object.defineProperty(Array.prototype,"answer",{get(){console.log("array getter");return 1}});function key(){console.log("key");return"answer"}[1,2][key()];
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Object.defineProperty(Array.prototype,"answer",{get:()=>(console.log("array getter"),1)});function key(){return console.log("key"),"answer"}[1,2][key()];
```

## prints {"mode":"minify","compress":{"pureGetters":false},"mangle":false}: code

```
Object.defineProperty(Array.prototype,"answer",{get:()=>(console.log("array getter"),1)});function key(){return console.log("key"),"answer"}[1,2][key()];
```

## prints {"mode":"minify","compress":{"pristineGlobals":false},"mangle":false}: code

```
Object.defineProperty(Array.prototype,"answer",{get:()=>(console.log("array getter"),1)});function key(){return console.log("key"),"answer"}[1,2][key()];
```

## prints {"mode":"copy"}: code

```
Object.defineProperty(Array.prototype, "answer", {
	get() {
		console.log("array getter");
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
[1, 2][key()];

```
