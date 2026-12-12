## tokenizes: tokens

```
name[0,1] &&[1,3] void[3,7] ([7,8] name[8,9] ([9,10] )[10,11] ,[11,12] name[12,13] ([13,14] )[14,15] )[15,16] ;[16,17] name[17,18] ?[18,19] void[19,23] ([23,24] name[24,25] ([25,26] )[26,27] ,[27,28] name[28,29] ([29,30] )[30,31] )[31,32] :[32,33] name[33,34] ([34,35] )[35,36] ;[36,37] name[37,38] &&[38,40] !/~[40,41] ([41,42] name[42,43] =[43,44] num[44,45] )[45,46] ;[46,47] name[47,48] ?[48,49] !/~[49,50] ([50,51] name[51,52] =[52,53] num[53,54] ,[54,55] num[55,56] )[56,57] :[57,58] name[58,59] ([59,60] )[60,61] ;[61,62] name[62,63] &&[63,65] ([65,66] ([66,67] )[67,68] =>[68,70] {[70,71] name[71,72] ([72,73] )[73,74] ;[74,75] name[75,76] ([76,77] )[77,78] }[78,79] )[79,80] ([80,81] )[81,82] end=82
```

## parses: tree

```
Program[0,82] sourceType="module"
  body[0]: ExpressionStatement[0,17]
    expression: LogicalExpression[0,16] operator="&&"
      left: Identifier[0,1] name="a"
      right: UnaryExpression[3,16] prefix operator="void"
        argument: SequenceExpression[8,15]
          expressions[0]: CallExpression[8,11]
            callee: Identifier[8,9] name="x"
          expressions[1]: CallExpression[12,15]
            callee: Identifier[12,13] name="y"
  body[1]: ExpressionStatement[17,37]
    expression: ConditionalExpression[17,36]
      test: Identifier[17,18] name="a"
      consequent: UnaryExpression[19,32] prefix operator="void"
        argument: SequenceExpression[24,31]
          expressions[0]: CallExpression[24,27]
            callee: Identifier[24,25] name="x"
          expressions[1]: CallExpression[28,31]
            callee: Identifier[28,29] name="y"
      alternate: CallExpression[33,36]
        callee: Identifier[33,34] name="b"
  body[2]: ExpressionStatement[37,47]
    expression: LogicalExpression[37,46] operator="&&"
      left: Identifier[37,38] name="a"
      right: UnaryExpression[40,46] prefix operator="!"
        argument: AssignmentExpression[42,45] operator="="
          left: Identifier[42,43] name="x"
          right: Literal[44,45] value=1 raw="1"
  body[3]: ExpressionStatement[47,62]
    expression: ConditionalExpression[47,61]
      test: Identifier[47,48] name="a"
      consequent: UnaryExpression[49,57] prefix operator="!"
        argument: SequenceExpression[51,56]
          expressions[0]: AssignmentExpression[51,54] operator="="
            left: Identifier[51,52] name="x"
            right: Literal[53,54] value=1 raw="1"
          expressions[1]: Literal[55,56] value=2 raw="2"
      alternate: CallExpression[58,61]
        callee: Identifier[58,59] name="b"
  body[4]: ExpressionStatement[62,82]
    expression: LogicalExpression[62,82] operator="&&"
      left: Identifier[62,63] name="a"
      right: CallExpression[65,82]
        callee: ArrowFunctionExpression[66,79]
          body: BlockStatement[70,79]
            body[0]: ExpressionStatement[71,75]
              expression: CallExpression[71,74]
                callee: Identifier[71,72] name="x"
            body[1]: ExpressionStatement[75,78]
              expression: CallExpression[75,78]
                callee: Identifier[75,76] name="y"
```

## prints {"mode":"beautify"}: code

```
a && void (x(), y());
a ? void (x(), y()) : b();
a && !(x = 1);
a ? !(x = 1, 2) : b();
a &&
  (
    () => {
      x();
      y();
    }
  )();
```

## prints {"mode":"minify"}: code

```
a&&void(x(),y());a?void(x(),y()):b();a&&!(x=1);a?!(x=1,2):b();a&&(()=>{x();y()})();
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":false}: code

```
a&&(x(),y()),a?(x(),y()):b(),a&&(x=1),a?(x=1,2):b(),a&&(x(),y());
```

## prints {"mode":"copy"}: code

```
a&&void(x(),y());a?void(x(),y()):b();a&&!(x=1);a?!(x=1,2):b();a&&(()=>{x();y()})()
```
