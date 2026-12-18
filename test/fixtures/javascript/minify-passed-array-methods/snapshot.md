## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,23] )[23,24] {[25,26] return[28,34] name[35,41] .[41,42] name[42,46] ([46,47] {[47,48] num[49,50] :[50,51] string[52,55|53,54]="x" }[56,57] )[57,58] ;[58,59] }[60,61] name[62,69] .[69,70] name[70,73] ([73,74] name[74,81] ([81,82] {[82,83] name[84,88] ([88,89] )[89,90] {[91,92] return[93,99] [[100,101] string[101,109|102,108]="custom" ][109,110] ;[110,111] }[112,113] }[114,115] )[115,116] )[116,117] ;[117,118] end=119
```

## parses: tree

```
Program[0,119] sourceType="module"
  body[0]: FunctionDeclaration[0,61]
    id: Identifier[9,16] name="getKeys"
    params: Identifier[17,23] name="Object"
    body: BlockStatement[25,61]
      body: ReturnStatement[28,59]
        argument: CallExpression[35,58]
          callee: MemberExpression[35,46]
            object: Identifier[35,41] name="Object"
            property: Identifier[42,46] name="keys"
          arguments: ObjectExpression[47,57]
            properties: Property[49,55] kind="init"
              key: Literal[49,50] value=1 raw="1"
              value: Literal[52,55] value="x" raw="\"x\""
  body[1]: ExpressionStatement[62,118]
    expression: CallExpression[62,117]
      callee: MemberExpression[62,73]
        object: Identifier[62,69] name="console"
        property: Identifier[70,73] name="log"
      arguments: CallExpression[74,116]
        callee: Identifier[74,81] name="getKeys"
        arguments: ObjectExpression[82,115]
          properties: Property[84,113] method kind="init"
            key: Identifier[84,88] name="keys"
            value: FunctionExpression[88,113]
              body: BlockStatement[91,113]
                body: ReturnStatement[93,111]
                  argument: ArrayExpression[100,110]
                    elements: Literal[101,109] value="custom" raw="\"custom\""
```

## prints {"mode":"beautify"}: code

```
function getKeys(Object) {
  return Object.keys({ 1: "x" });
}
console.log(
  getKeys({
    keys() {
      return ["custom"];
    },
  })
);
```

## prints {"mode":"minify"}: code

```
function getKeys(Object){return Object.keys({1:"x"})}console.log(getKeys({keys(){return["custom"]}}));
```

## prints {"mode":"minify","compress":{"defaults":false,"evaluate":true},"mangle":false}: code

```
function getKeys(Object){return Object.keys({1:"x"})}console.log(getKeys({keys(){return["custom"]}}));
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":false,"ecma":2020}: code

```
function getKeys(e){return e.keys({1:`x`})}console.log(getKeys({keys(){return[`custom`]}}));
```

## prints {"mode":"copy"}: code

```
function getKeys(Object) {
	return Object.keys({ 1: "x" });
}
console.log(getKeys({ keys() { return ["custom"]; } }));

```
