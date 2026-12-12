## tokenizes: tokens

```
name[0,6] .[6,7] name[7,22] ([22,23] name[23,38] .[38,39] name[39,67] ([67,68] +/-[68,69] num[69,70] ,[70,71] +/-[72,73] num[73,74] )[74,75] ,[75,76] [[77,78] ][78,79] )[79,80] ;[80,81] name[82,88] .[88,89] name[89,104] ([104,105] name[105,120] .[120,121] name[121,148] ([148,149] +/-[149,150] num[150,151] ,[151,152] +/-[153,154] num[154,155] )[155,156] ,[156,157] [[158,159] num[159,160] ][160,161] )[161,162] ;[162,163] name[164,170] .[170,171] name[171,186] ([186,187] name[187,202] .[202,203] name[203,227] ([227,228] +/-[228,229] num[229,230] ,[230,231] +/-[232,233] num[233,234] )[234,235] ,[235,236] [[237,238] num[238,239] ,[239,240] num[241,242] ][242,243] )[243,244] ;[244,245] end=246
```

## parses: tree

```
Program[0,246] sourceType="module"
  body[0]: ExpressionStatement[0,81]
    expression: CallExpression[0,80]
      callee: MemberExpression[0,22]
        object: Identifier[0,6] name="assert"
        property: Identifier[7,22] name="deepStrictEqual"
      arguments[0]: CallExpression[23,75]
        callee: MemberExpression[23,67]
          object: Identifier[23,38] name="linesCollection"
          property: Identifier[39,67] name="getViewLinesIndentGuides____"
        arguments[0]: UnaryExpression[68,70] prefix operator="-"
          argument: Literal[69,70] value=1 raw="1"
        arguments[1]: UnaryExpression[72,74] prefix operator="-"
          argument: Literal[73,74] value=1 raw="1"
      arguments[1]: ArrayExpression[77,79]
  body[1]: ExpressionStatement[82,163]
    expression: CallExpression[82,162]
      callee: MemberExpression[82,104]
        object: Identifier[82,88] name="assert"
        property: Identifier[89,104] name="deepStrictEqual"
      arguments[0]: CallExpression[105,156]
        callee: MemberExpression[105,148]
          object: Identifier[105,120] name="linesCollection"
          property: Identifier[121,148] name="getViewLinesIndentGuides___"
        arguments[0]: UnaryExpression[149,151] prefix operator="-"
          argument: Literal[150,151] value=1 raw="1"
        arguments[1]: UnaryExpression[153,155] prefix operator="-"
          argument: Literal[154,155] value=1 raw="1"
      arguments[1]: ArrayExpression[158,161]
        elements: Literal[159,160] value=1 raw="1"
  body[2]: ExpressionStatement[164,245]
    expression: CallExpression[164,244]
      callee: MemberExpression[164,186]
        object: Identifier[164,170] name="assert"
        property: Identifier[171,186] name="deepStrictEqual"
      arguments[0]: CallExpression[187,235]
        callee: MemberExpression[187,227]
          object: Identifier[187,202] name="linesCollection"
          property: Identifier[203,227] name="getViewLinesIndentGuides"
        arguments[0]: UnaryExpression[228,230] prefix operator="-"
          argument: Literal[229,230] value=1 raw="1"
        arguments[1]: UnaryExpression[232,234] prefix operator="-"
          argument: Literal[233,234] value=1 raw="1"
      arguments[1]: ArrayExpression[237,243]
        elements[0]: Literal[238,239] value=1 raw="1"
        elements[1]: Literal[241,242] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
assert.deepStrictEqual(
  linesCollection.getViewLinesIndentGuides____(-1, -1),
  []
);
assert.deepStrictEqual(
  linesCollection.getViewLinesIndentGuides___(-1, -1),
  [1]
);
assert.deepStrictEqual(
  linesCollection.getViewLinesIndentGuides(-1, -1),
  [1, 2]
);
```

## prints {"mode":"minify"}: code

```
assert.deepStrictEqual(linesCollection.getViewLinesIndentGuides____(-1,-1),[]);assert.deepStrictEqual(linesCollection.getViewLinesIndentGuides___(-1,-1),[1]);assert.deepStrictEqual(linesCollection.getViewLinesIndentGuides(-1,-1),[1,2]);
```

## prints {"mode":"copy"}: code

```
assert.deepStrictEqual(linesCollection.getViewLinesIndentGuides____(-1, -1), []);
assert.deepStrictEqual(linesCollection.getViewLinesIndentGuides___(-1, -1), [1]);
assert.deepStrictEqual(linesCollection.getViewLinesIndentGuides(-1, -1), [1, 2]);

```
