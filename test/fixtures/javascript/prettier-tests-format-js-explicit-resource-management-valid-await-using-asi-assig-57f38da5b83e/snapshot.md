## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[23,28] name[29,34] name[37,42] =[43,44] name[45,46] ([46,47] )[47,48] ;[48,49] }[50,51] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: FunctionDeclaration[0,51] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,51]
      body[0]: ExpressionStatement[23,34]
        expression: AwaitExpression[23,34]
          argument: Identifier[29,34] name="using"
      body[1]: ExpressionStatement[37,49]
        expression: AssignmentExpression[37,48] operator="="
          left: Identifier[37,42] name="using"
          right: CallExpression[45,48]
            callee: Identifier[45,46] name="h"
```

## prints {"mode":"beautify"}: code

```
async function f() {
  await using;
  using = h();
}
```

## prints {"mode":"minify"}: code

```
async function f(){await using;using=h()}
```

## prints {"mode":"copy"}: code

```
async function f() {
  await using
  using = h();
}

```
