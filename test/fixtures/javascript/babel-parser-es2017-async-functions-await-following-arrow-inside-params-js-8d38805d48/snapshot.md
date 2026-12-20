## tokenizes: tokens

```
([0,1] name[1,6] function[7,15] ([16,17] )[17,18] {[19,20] function[23,31] name[32,33] ([33,34] name[34,35] =[35,36] ([36,37] )[37,38] =>[38,40] null[40,44] )[44,45] {[46,47] }[47,48] name[51,56] null[57,61] ;[61,62] }[63,64] )[64,65] ;[65,66] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body: ExpressionStatement[0,66]
    expression: FunctionExpression[1,64] async
      body: BlockStatement[19,64]
        body[0]: FunctionDeclaration[23,48]
          id: Identifier[32,33] name="f"
          params: AssignmentPattern[34,44]
            left: Identifier[34,35] name="_"
            right: ArrowFunctionExpression[36,44] expression
              body: Literal[40,44] raw="null"
          body: BlockStatement[46,48]
        body[1]: ExpressionStatement[51,62]
          expression: AwaitExpression[51,61]
            argument: Literal[57,61] raw="null"
```

## prints {"mode":"beautify"}: code

```
(
  async function () {
    function f(_ = () => null) {}
    await null;
  }
);
```

## prints {"mode":"minify"}: code

```
(async function(){function f(_=()=>null){}await null});
```

## prints {"mode":"copy"}: code

```
(async function () {
  function f(_=()=>null) {}
  await null;
});

```
