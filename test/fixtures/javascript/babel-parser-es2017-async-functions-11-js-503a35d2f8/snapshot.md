## tokenizes: tokens

```
name[0,5] function[6,14] name[15,18] ([18,19] )[19,20] {[21,22] }[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body[0]: ExpressionStatement[0,5]
    expression: Identifier[0,5] name="async"
  body[1]: FunctionDeclaration[6,23]
    id: Identifier[15,18] name="foo"
    body: BlockStatement[21,23]
```

## prints {"mode":"beautify"}: code

```
async;
function foo() {}
```

## prints {"mode":"minify"}: code

```
async;function foo(){}
```

## prints {"mode":"copy"}: code

```
async
function foo() {}
```
