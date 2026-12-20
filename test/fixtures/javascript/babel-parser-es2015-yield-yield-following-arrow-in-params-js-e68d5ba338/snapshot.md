## tokenizes: tokens

```
([0,1] function[1,9] *[9,10] ([11,12] )[12,13] {[14,15] function[18,26] name[27,28] ([28,29] name[29,30] =[30,31] ([31,32] )[32,33] =>[33,35] null[35,39] )[39,40] {[41,42] }[42,43] name[46,51] ;[51,52] }[53,54] )[54,55] ;[55,56] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body: ExpressionStatement[0,56]
    expression: FunctionExpression[1,54] generator
      body: BlockStatement[14,54]
        body[0]: FunctionDeclaration[18,43]
          id: Identifier[27,28] name="f"
          params: AssignmentPattern[29,39]
            left: Identifier[29,30] name="_"
            right: ArrowFunctionExpression[31,39] expression
              body: Literal[35,39] raw="null"
          body: BlockStatement[41,43]
        body[1]: ExpressionStatement[46,52]
          expression: YieldExpression[46,51]
```

## prints {"mode":"beautify"}: code

```
(
  function* () {
    function f(_ = () => null) {}
    yield;
  }
);
```

## prints {"mode":"minify"}: code

```
(function*(){function f(_=()=>null){}yield});
```

## prints {"mode":"copy"}: code

```
(function* () {
  function f(_=()=>null) {}
  yield;
});
```
