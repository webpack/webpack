## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ||[6,8] comment[9,19|11,19|9,11]// name[20,21] ;[21,22] name[24,25] =[26,27] name[28,29] ||[30,32] comment[33,113|35,113|33,35]// name[114,115] ;[115,116] name[118,119] =[120,121] name[122,123] &&[124,126] comment[127,137|129,137|127,129]// name[138,139] ;[139,140] name[142,143] =[144,145] name[146,147] &&[148,150] comment[151,231|153,231|151,153]// name[232,233] ;[233,234] name[236,237] =[238,239] name[240,241] +/-[242,243] comment[244,254|246,254|244,246]// name[255,256] ;[256,257] name[259,260] =[261,262] name[263,264] +/-[265,266] comment[267,347|269,347|267,269]// name[348,349] ;[349,350] end=350
```

## parses: tree

```
Program[0,350] sourceType="module"
  body[0]: ExpressionStatement[0,22]
    expression: AssignmentExpression[0,21] operator="="
      left: Identifier[0,1] name="a"
      right: LogicalExpression[4,21] operator="||"
        left: Identifier[4,5] name="b"
        right: Identifier[20,21] name="c"
  body[1]: ExpressionStatement[24,116]
    expression: AssignmentExpression[24,115] operator="="
      left: Identifier[24,25] name="a"
      right: LogicalExpression[28,115] operator="||"
        left: Identifier[28,29] name="b"
        right: Identifier[114,115] name="c"
  body[2]: ExpressionStatement[118,140]
    expression: AssignmentExpression[118,139] operator="="
      left: Identifier[118,119] name="a"
      right: LogicalExpression[122,139] operator="&&"
        left: Identifier[122,123] name="b"
        right: Identifier[138,139] name="c"
  body[3]: ExpressionStatement[142,234]
    expression: AssignmentExpression[142,233] operator="="
      left: Identifier[142,143] name="a"
      right: LogicalExpression[146,233] operator="&&"
        left: Identifier[146,147] name="b"
        right: Identifier[232,233] name="c"
  body[4]: ExpressionStatement[236,257]
    expression: AssignmentExpression[236,256] operator="="
      left: Identifier[236,237] name="a"
      right: BinaryExpression[240,256] operator="+"
        left: Identifier[240,241] name="b"
        right: Identifier[255,256] name="c"
  body[5]: ExpressionStatement[259,350]
    expression: AssignmentExpression[259,349] operator="="
      left: Identifier[259,260] name="a"
      right: BinaryExpression[263,349] operator="+"
        left: Identifier[263,264] name="b"
        right: Identifier[348,349] name="c"
```

## prints {"mode":"beautify"}: code

```
a = b || c;

a = b || c;

a = b && c;

a = b && c;

a = b + c;

a = b + c;
```

## prints {"mode":"minify"}: code

```
a=b||c;a=b||c;a=b&&c;a=b&&c;a=b+c;a=b+c;
```

## prints {"mode":"copy"}: code

```
a = b || // Comment
c;

a = b || // TODO this is a very very very very long comment that makes it go > 80 columns
c;

a = b && // Comment
c;

a = b && // TODO this is a very very very very long comment that makes it go > 80 columns
c;

a = b + // Comment
c;

a = b + // TODO this is a very very very very long comment that makes it go > 80 columns
c;
```
