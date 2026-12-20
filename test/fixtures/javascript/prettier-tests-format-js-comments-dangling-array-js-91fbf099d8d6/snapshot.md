## tokenizes: tokens

```
name[0,6] ([6,7] ([7,8] )[8,9] =>[10,12] {[13,14] }[14,15] )[15,16] .[16,17] name[17,43] ([43,44] [[44,45] comment[48,59|50,59|48,50]// ][60,61] )[61,62] ;[62,63] [[65,66] num[66,67] comment[68,87|70,85|68,70]/* ,[87,88] num[89,90] comment[91,111|93,109|91,93]/* ,[111,112] num[113,114] ][114,115] ;[115,116] end=117
```

## parses: tree

```
Program[0,117] sourceType="module"
  body[0]: ExpressionStatement[0,63]
    expression: CallExpression[0,62]
      callee: MemberExpression[0,43]
        object: CallExpression[0,16]
          callee: Identifier[0,6] name="expect"
          arguments: ArrowFunctionExpression[7,15]
            body: BlockStatement[13,15]
        property: Identifier[17,43] name="toTriggerReadyStateChanges"
      arguments: ArrayExpression[44,61]
  body[1]: ExpressionStatement[65,116]
    expression: ArrayExpression[65,115]
      elements[0]: Literal[66,67] value=1 raw="1"
      elements[1]: Literal[89,90] value=2 raw="2"
      elements[2]: Literal[113,114] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
expect(() => {}).toTriggerReadyStateChanges([]);

[1, 2, 3];
```

## prints {"mode":"minify"}: code

```
expect(()=>{}).toTriggerReadyStateChanges([]);[1,2,3];
```

## prints {"mode":"copy"}: code

```
expect(() => {}).toTriggerReadyStateChanges([
  // Nothing.
]);

[1 /* first comment */, 2 /* second comment */, 3];

```
