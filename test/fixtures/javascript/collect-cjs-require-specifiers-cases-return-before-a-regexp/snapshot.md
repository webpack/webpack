## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] return[15,21] regexp[22,25|23,24]=/a/ ;[25,26] }[27,28] name[29,36] ([36,37] string[37,42|38,41]="./a" )[42,43] ;[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body[0]: FunctionDeclaration[0,28]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,28]
      body: ReturnStatement[15,26]
        argument: Literal[22,25] raw="/a/"
  body[1]: ExpressionStatement[29,44]
    expression: CallExpression[29,43]
      callee: Identifier[29,36] name="require"
      arguments: Literal[37,42] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
function f() {
  return /a/;
}
require("./a");
```

## prints {"mode":"minify"}: code

```
function f(){return/a/}require("./a");
```

## prints {"mode":"copy"}: code

```
function f() { return /a/; }
require("./a");
```
