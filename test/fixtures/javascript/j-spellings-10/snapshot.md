## tokenizes: tokens

```
function[0,8] *[8,9] name[10,11] ([11,12] )[12,13] {[14,15] name[17,24] .[24,25] name[25,28] ([28,29] string[29,32|30,31]="a" )[32,33] ;[33,34] name[36,41] string[42,45|43,44]="b" ;[45,46] }[47,48] name[49,54] function[55,63] name[64,65] ([65,66] )[66,67] {[68,69] name[71,78] .[78,79] name[79,82] ([82,83] name[83,88] string[89,92|90,91]="c" )[92,93] ;[93,94] }[95,96] name[97,104] .[104,105] name[105,108] ([108,109] [[109,110] ...[110,113] name[113,114] ([114,115] )[115,116] ][116,117] .[117,118] name[118,122] ([122,123] string[123,125|124,124]="" )[125,126] )[126,127] ;[127,128] name[129,130] ([130,131] )[131,132] ;[132,133] end=134
```

## parses: tree

```
Program[0,134] sourceType="module"
  body[0]: FunctionDeclaration[0,48] generator
    id: Identifier[10,11] name="g"
    body: BlockStatement[14,48]
      body[0]: ExpressionStatement[17,34]
        expression: CallExpression[17,33]
          callee: MemberExpression[17,28]
            object: Identifier[17,24] name="console"
            property: Identifier[25,28] name="log"
          arguments: Literal[29,32] value="a" raw="\"a\""
      body[1]: ExpressionStatement[36,46]
        expression: YieldExpression[36,45]
          argument: Literal[42,45] value="b" raw="\"b\""
  body[1]: FunctionDeclaration[49,96] async
    id: Identifier[64,65] name="f"
    body: BlockStatement[68,96]
      body: ExpressionStatement[71,94]
        expression: CallExpression[71,93]
          callee: MemberExpression[71,82]
            object: Identifier[71,78] name="console"
            property: Identifier[79,82] name="log"
          arguments: AwaitExpression[83,92]
            argument: Literal[89,92] value="c" raw="\"c\""
  body[2]: ExpressionStatement[97,128]
    expression: CallExpression[97,127]
      callee: MemberExpression[97,108]
        object: Identifier[97,104] name="console"
        property: Identifier[105,108] name="log"
      arguments: CallExpression[109,126]
        callee: MemberExpression[109,122]
          object: ArrayExpression[109,117]
            elements: SpreadElement[110,116]
              argument: CallExpression[113,116]
                callee: Identifier[113,114] name="g"
          property: Identifier[118,122] name="join"
        arguments: Literal[123,125] raw="\"\""
  body[3]: ExpressionStatement[129,133]
    expression: CallExpression[129,132]
      callee: Identifier[129,130] name="f"
```

## prints {"mode":"beautify"}: code

```
function* g() {
  console.log("a");
  yield "b";
}
async function f() {
  console.log(await "c");
}
console.log([...g()].join(""));
f();
```

## prints {"mode":"minify"}: code

```
function*g(){console.log("a");yield"b"}async function f(){console.log(await"c")}console.log([...g()].join(""));f();
```

## prints {"mode":"minify","compress":{},"ecma":2020}: code

```
function*g(){console.log(`a`),yield`b`}async function f(){console.log(await`c`)}console.log([...g()].join(``)),f();
```

## prints {"mode":"copy"}: code

```
function* g() {
	console.log("a");
	yield "b";
}
async function f() {
	console.log(await "c");
}
console.log([...g()].join(""));
f();

```
