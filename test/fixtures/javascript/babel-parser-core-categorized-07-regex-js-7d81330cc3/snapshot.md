## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] }[16,17] regexp[18,23|19,21|22,23]=/42/i end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body[0]: FunctionDeclaration[0,17]
    id: Identifier[9,12] name="foo"
    body: BlockStatement[15,17]
  body[1]: ExpressionStatement[18,23]
    expression: Literal[18,23] raw="/42/i"
```

## prints {"mode":"beautify"}: code

```
function foo() {}
/42/i;
```

## prints {"mode":"minify"}: code

```
function foo(){}/42/i;
```

## prints {"mode":"copy"}: code

```
function foo() {} /42/i

```
