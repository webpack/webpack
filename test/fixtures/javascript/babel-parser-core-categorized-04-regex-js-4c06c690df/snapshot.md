## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] )[12,13] {[14,15] return[18,24] function[27,35] name[36,39] ([39,40] )[40,41] {[42,43] }[43,44] regexp[47,52|48,50|51,52]=/42/i }[53,54] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body: FunctionDeclaration[0,54]
    id: Identifier[9,11] name="fn"
    body: BlockStatement[14,54]
      body[0]: ReturnStatement[18,24]
      body[1]: FunctionDeclaration[27,44]
        id: Identifier[36,39] name="foo"
        body: BlockStatement[42,44]
      body[2]: ExpressionStatement[47,52]
        expression: Literal[47,52] raw="/42/i"
```

## prints {"mode":"beautify"}: code

```
function fn() {
  return;
  function foo() {}
  /42/i;
}
```

## prints {"mode":"minify"}: code

```
function fn(){return;function foo(){}/42/i}
```

## prints {"mode":"copy"}: code

```
function fn() {
  return
  function foo() {}
  /42/i
}

```
