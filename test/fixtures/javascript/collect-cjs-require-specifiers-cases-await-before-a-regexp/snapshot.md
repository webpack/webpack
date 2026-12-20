## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[21,26] /[27,28] error[36,36]:missing-unicode-escape end=36
```

## parses: tree

```
Program[0,77] sourceType="module"
  body[0]: FunctionDeclaration[0,61] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,61]
      body: ExpressionStatement[21,59]
        expression: AwaitExpression[21,58]
          argument: CallExpression[27,58]
            callee: MemberExpression[27,55]
              object: Literal[27,50] raw="/require\\(\"\\.\\/nope\"\\)/"
              property: Identifier[51,55] name="test"
            arguments: Identifier[56,57] name="s"
  body[1]: ExpressionStatement[62,77]
    expression: CallExpression[62,76]
      callee: Identifier[62,69] name="require"
      arguments: Literal[70,75] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
async function f() {
  await /require\("\.\/nope"\)/.test(s);
}
require("./a");
```

## prints {"mode":"minify"}: code

```
async function f(){await/require\("\.\/nope"\)/.test(s)}require("./a");
```

## prints {"mode":"copy"}: code

```
async function f() { await /require\("\.\/nope"\)/.test(s); }
require("./a");
```
