## tokenizes: tokens

```
name[0,5] function[6,14] name[15,18] ([18,19] )[19,20] {[21,22] }[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body[0]: ExpressionStatement[0,5]
    expression: Identifier[0,5] name="async"
  body[1]: FunctionDeclaration[6,24]
    id: Identifier[15,18] name="foo"
    body: BlockStatement[21,24]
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
function foo() { }

```
