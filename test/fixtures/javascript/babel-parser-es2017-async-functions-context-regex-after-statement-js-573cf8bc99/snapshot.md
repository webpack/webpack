## tokenizes: tokens

```
name[0,5] function[6,14] name[15,17] ([17,18] )[18,19] {[20,21] }[21,22] regexp[23,29|24,27|28,29]=/foo/g end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body[0]: FunctionDeclaration[0,22] async
    id: Identifier[15,17] name="fn"
    body: BlockStatement[20,22]
  body[1]: ExpressionStatement[23,29]
    expression: Literal[23,29] raw="/foo/g"
```

## prints {"mode":"beautify"}: code

```
async function fn() {}
/foo/g;
```

## prints {"mode":"minify"}: code

```
async function fn(){}/foo/g;
```

## prints {"mode":"copy"}: code

```
async function fn() {}
/foo/g
```
