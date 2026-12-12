## tokenizes: tokens

```
function[0,8] *[8,9] name[10,11] ([11,12] )[12,13] {[14,15] name[18,23] ([24,25] name[25,26] ,[26,27] name[28,29] )[29,30] ;[30,31] name[34,39] ([40,41] name[41,60] ,[60,61] name[62,81] ,[81,82] name[83,102] ,[102,103] name[104,123] )[123,124] ;[124,125] name[128,133] *[133,134] ([135,136] name[136,155] ,[155,156] name[157,176] ,[176,177] name[178,197] ,[197,198] name[199,218] )[218,219] ;[219,220] name[223,228] ([229,230] comment[235,245|237,245|235,237]// name[250,251] ,[251,252] name[253,254] )[257,258] ;[258,259] }[260,261] end=262
```

## parses: tree

```
Program[0,262] sourceType="module"
  body: FunctionDeclaration[0,261] generator
    id: Identifier[10,11] name="f"
    body: BlockStatement[14,261]
      body[0]: ExpressionStatement[18,31]
        expression: YieldExpression[18,30]
          argument: SequenceExpression[25,29]
            expressions[0]: Identifier[25,26] name="a"
            expressions[1]: Identifier[28,29] name="b"
      body[1]: ExpressionStatement[34,125]
        expression: YieldExpression[34,124]
          argument: SequenceExpression[41,123]
            expressions[0]: Identifier[41,60] name="aLongIdentifierName"
            expressions[1]: Identifier[62,81] name="aLongIdentifierName"
            expressions[2]: Identifier[83,102] name="aLongIdentifierName"
            expressions[3]: Identifier[104,123] name="aLongIdentifierName"
      body[2]: ExpressionStatement[128,220]
        expression: YieldExpression[128,219] delegate
          argument: SequenceExpression[136,218]
            expressions[0]: Identifier[136,155] name="aLongIdentifierName"
            expressions[1]: Identifier[157,176] name="aLongIdentifierName"
            expressions[2]: Identifier[178,197] name="aLongIdentifierName"
            expressions[3]: Identifier[199,218] name="aLongIdentifierName"
      body[3]: ExpressionStatement[223,259]
        expression: YieldExpression[223,258]
          argument: SequenceExpression[250,254]
            expressions[0]: Identifier[250,251] name="a"
            expressions[1]: Identifier[253,254] name="b"
```

## prints {"mode":"beautify"}: code

```
function* f() {
  yield (a, b);
  yield (
    aLongIdentifierName,
    aLongIdentifierName,
    aLongIdentifierName,
    aLongIdentifierName
  );
  yield* (
    aLongIdentifierName,
    aLongIdentifierName,
    aLongIdentifierName,
    aLongIdentifierName
  );
  yield (a, b);
}
```

## prints {"mode":"minify"}: code

```
function*f(){yield(a,b);yield(aLongIdentifierName,aLongIdentifierName,aLongIdentifierName,aLongIdentifierName);yield*(aLongIdentifierName,aLongIdentifierName,aLongIdentifierName,aLongIdentifierName);yield(a,b)}
```

## prints {"mode":"copy"}: code

```
function* f() {
  yield (a, b);
  yield (aLongIdentifierName, aLongIdentifierName, aLongIdentifierName, aLongIdentifierName);
  yield* (aLongIdentifierName, aLongIdentifierName, aLongIdentifierName, aLongIdentifierName);
  yield (
    // comment
    a, b
  );
}

```
