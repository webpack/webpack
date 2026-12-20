## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[21,26] name[27,32] name[33,34] =[35,36] num[37,38] ;[38,39] }[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: FunctionDeclaration[0,41] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,41]
      body[0]: ExpressionStatement[21,32]
        expression: AwaitExpression[21,32]
          argument: Identifier[27,32] name="using"
      body[1]: ExpressionStatement[33,39]
        expression: AssignmentExpression[33,38] operator="="
          left: Identifier[33,34] name="x"
          right: Literal[37,38] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
async function f() {
  await using;
  x = 1;
}
```

## prints {"mode":"minify"}: code

```
async function f(){await using;x=1}
```

## prints {"mode":"copy"}: code

```
async function f() { await using
x = 1; }
```
