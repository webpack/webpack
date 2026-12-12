## tokenizes: tokens

```
name[0,2] .[2,3] name[3,14] ([14,15] name[15,23] )[23,24] .[24,25] name[25,32] ([32,33] function[33,41] ([42,43] name[43,51] )[51,52] {[53,54] ([57,58] name[58,62] ?[63,64] name[65,67] .[67,68] name[68,72] :[73,74] name[75,77] )[77,78] ([78,79] name[84,92] ,[92,93] name[98,107] ([107,108] name[108,115] ,[115,116] name[117,125] ,[125,126] name[127,131] )[131,132] ,[132,133] num[138,147]=2000000 ,[147,148] )[151,152] ;[152,153] }[154,155] )[155,156] ;[156,157] {[159,160] ([163,164] name[164,168] ?[169,170] name[171,173] .[173,174] name[174,178] :[179,180] name[181,183] )[183,184] ([184,185] name[190,198] ,[198,199] name[204,213] ([213,214] name[214,221] ,[221,222] name[223,231] ,[231,232] name[233,237] )[237,238] ,[238,239] num[244,253]=2000000 ,[253,254] )[257,258] ;[258,259] }[260,261] end=262
```

## parses: tree

```
Program[0,262] sourceType="module"
  body[0]: ExpressionStatement[0,157]
    expression: CallExpression[0,156]
      callee: MemberExpression[0,32]
        object: CallExpression[0,24]
          callee: MemberExpression[0,14]
            object: Identifier[0,2] name="fs"
            property: Identifier[3,14] name="readdirSync"
          arguments: Identifier[15,23] name="suiteLoc"
        property: Identifier[25,32] name="forEach"
      arguments: FunctionExpression[33,155]
        params: Identifier[43,51] name="testName"
        body: BlockStatement[53,155]
          body: ExpressionStatement[57,153]
            expression: CallExpression[57,152]
              callee: ConditionalExpression[58,77]
                test: Identifier[58,62] name="skip"
                consequent: MemberExpression[65,72]
                  object: Identifier[65,67] name="it"
                  property: Identifier[68,72] name="skip"
                alternate: Identifier[75,77] name="it"
              arguments[0]: Identifier[84,92] name="testName"
              arguments[1]: CallExpression[98,132]
                callee: Identifier[98,107] name="buildTest"
                arguments[0]: Identifier[108,115] name="binName"
                arguments[1]: Identifier[117,125] name="testName"
                arguments[2]: Identifier[127,131] name="opts"
              arguments[2]: Literal[138,147] value=2000000 raw="2_000_000"
  body[1]: BlockStatement[159,261]
    body: ExpressionStatement[163,259]
      expression: CallExpression[163,258]
        callee: ConditionalExpression[164,183]
          test: Identifier[164,168] name="skip"
          consequent: MemberExpression[171,178]
            object: Identifier[171,173] name="it"
            property: Identifier[174,178] name="skip"
          alternate: Identifier[181,183] name="it"
        arguments[0]: Identifier[190,198] name="testName"
        arguments[1]: CallExpression[204,238]
          callee: Identifier[204,213] name="buildTest"
          arguments[0]: Identifier[214,221] name="binName"
          arguments[1]: Identifier[223,231] name="testName"
          arguments[2]: Identifier[233,237] name="opts"
        arguments[2]: Literal[244,253] value=2000000 raw="2_000_000"
```

## prints {"mode":"beautify"}: code

```
fs.readdirSync(suiteLoc).forEach(
  function(testName) {
    (skip ? it.skip : it)(testName, buildTest(binName, testName, opts), 2e6);
  }
);
{
  (skip ? it.skip : it)(testName, buildTest(binName, testName, opts), 2e6);
}
```

## prints {"mode":"minify"}: code

```
fs.readdirSync(suiteLoc).forEach(function(testName){(skip?it.skip:it)(testName,buildTest(binName,testName,opts),2e6)});{(skip?it.skip:it)(testName,buildTest(binName,testName,opts),2e6)}
```

## prints {"mode":"copy"}: code

```
fs.readdirSync(suiteLoc).forEach(function (testName) {
  (skip ? it.skip : it)(
    testName,
    buildTest(binName, testName, opts),
    2_000_000,
  );
});

{
  (skip ? it.skip : it)(
    testName,
    buildTest(binName, testName, opts),
    2_000_000,
  );
}

```
