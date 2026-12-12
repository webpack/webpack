## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] name[12,13] =[14,15] name[16,21] function[22,30] ([31,32] )[32,33] {[34,35] name[36,41] num[42,43] }[44,45] )[45,46] {[47,48] }[48,49] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: FunctionDeclaration[0,49]
    id: Identifier[9,11] name="fn"
    params: AssignmentPattern[12,45]
      left: Identifier[12,13] name="x"
      right: FunctionExpression[16,45] async
        body: BlockStatement[34,45]
          body: ExpressionStatement[36,43]
            expression: AwaitExpression[36,43]
              argument: Literal[42,43] value=1 raw="1"
    body: BlockStatement[47,49]
```

## prints {"mode":"beautify"}: code

```
function fn(
  x =
    async function() {
      await 1;
    }
) {}
```

## prints {"mode":"minify"}: code

```
function fn(x=async function(){await 1}){}
```

## prints {"mode":"copy"}: code

```
function fn(x = async function () { await 1 }) {}

```
