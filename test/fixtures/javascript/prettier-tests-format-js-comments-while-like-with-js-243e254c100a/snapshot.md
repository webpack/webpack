## tokenizes: tokens

```
with[0,4] ([4,5] name[10,13] comment[18,22|20,22|18,20]// )[25,26] {[27,28] }[28,29] with[31,35] ([35,36] name[36,39] )[39,40] comment[40,44|42,44|40,42]// {[45,46] }[46,47] with[49,53] ([53,54] name[54,57] )[57,58] comment[59,64|61,64|59,61]// {[65,66] }[66,67] with[69,73] ([73,74] name[74,77] )[77,78] {[78,79] }[79,80] comment[80,84|82,84|80,82]// with[86,90] ([90,91] name[91,94] )[94,95] comment[95,100|97,98|95,97]/* {[100,101] }[101,102] with[104,108] ([108,109] name[112,115] comment[116,120|118,120|116,118]// ??[123,125] name[126,129] comment[130,135|132,135|130,132]// )[138,139] {[139,140] }[140,141] with[143,147] ([147,148] name[148,151] )[151,152] {[153,154] }[154,155] comment[156,160|158,160|156,158]// with[162,166] ([166,167] name[167,170] )[170,171] comment[172,179|174,177|172,174]/* ++/--[180,182] name[182,183] ;[183,184] with[186,190] ([190,191] num[191,192] )[192,193] comment[194,198|196,198|194,196]// name[201,204] ([204,205] )[205,206] ;[206,207] with[209,213] ([214,215] num[215,216] )[216,217] {[218,219] comment[219,229|221,229|219,221]// }[230,231] with[233,237] ([238,239] num[239,240] )[240,241] {[242,243] comment[246,256|248,256|246,248]// }[257,258] with[260,264] ([265,266] num[266,267] )[267,268] {[269,270] comment[270,283|272,281|270,272]/* }[283,284] with[286,290] ([291,292] ([292,293] num[293,294] ,[294,295] num[296,297] comment[297,310|299,308|297,299]/* )[310,311] )[311,312] {[313,314] }[314,315] end=316
```

## parses: tree

```
Program[0,316] sourceType="script"
  body[0]: WithStatement[0,29]
    object: Identifier[10,13] name="foo"
    body: BlockStatement[27,29]
  body[1]: WithStatement[31,47]
    object: Identifier[36,39] name="foo"
    body: BlockStatement[45,47]
  body[2]: WithStatement[49,67]
    object: Identifier[54,57] name="foo"
    body: BlockStatement[65,67]
  body[3]: WithStatement[69,80]
    object: Identifier[74,77] name="foo"
    body: BlockStatement[78,80]
  body[4]: WithStatement[86,102]
    object: Identifier[91,94] name="foo"
    body: BlockStatement[100,102]
  body[5]: WithStatement[104,141]
    object: LogicalExpression[112,129] operator="??"
      left: Identifier[112,115] name="foo"
      right: Identifier[126,129] name="bar"
    body: BlockStatement[139,141]
  body[6]: WithStatement[143,155]
    object: Identifier[148,151] name="foo"
    body: BlockStatement[153,155]
  body[7]: WithStatement[162,184]
    object: Identifier[167,170] name="foo"
    body: ExpressionStatement[180,184]
      expression: UpdateExpression[180,183] prefix operator="++"
        argument: Identifier[182,183] name="x"
  body[8]: WithStatement[186,207]
    object: Literal[191,192] value=1 raw="1"
    body: ExpressionStatement[201,207]
      expression: CallExpression[201,206]
        callee: Identifier[201,204] name="foo"
  body[9]: WithStatement[209,231]
    object: Literal[215,216] value=0 raw="0"
    body: BlockStatement[218,231]
  body[10]: WithStatement[233,258]
    object: Literal[239,240] value=0 raw="0"
    body: BlockStatement[242,258]
  body[11]: WithStatement[260,284]
    object: Literal[266,267] value=0 raw="0"
    body: BlockStatement[269,284]
  body[12]: WithStatement[286,315]
    object: SequenceExpression[293,297]
      expressions[0]: Literal[293,294] value=0 raw="0"
      expressions[1]: Literal[296,297] value=0 raw="0"
    body: BlockStatement[313,315]
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:0)
```
