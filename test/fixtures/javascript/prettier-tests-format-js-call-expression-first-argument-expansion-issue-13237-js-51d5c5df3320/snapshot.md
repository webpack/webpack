## tokenizes: tokens

```
comment[0,15|2,13|0,2]/* name[17,38] ([38,39] function[39,47] ([48,49] name[52,69] ,[69,70] name[73,90] ,[90,91] name[94,111] ,[111,112] )[113,114] {[115,116] return[119,125] null[126,130] ;[130,131] }[132,133] ,[133,134] string[135,140|136,139]="xyz" )[140,141] ;[141,142] comment[144,190|146,188|144,146]/* name[192,213] ([213,214] function[214,222] ([223,224] name[227,244] ,[244,245] comment[247,249|249,249|247,249]// name[252,269] ,[269,270] name[273,290] ,[290,291] )[292,293] {[294,295] return[298,304] null[305,309] ;[309,310] }[311,312] ,[312,313] string[314,319|315,318]="xyz" )[319,320] ;[320,321] end=322
```

## parses: tree

```
Program[0,322] sourceType="module"
  body[0]: ExpressionStatement[17,142]
    expression: CallExpression[17,141]
      callee: Identifier[17,38] name="exportDefaultWhatever"
      arguments[0]: FunctionExpression[39,133]
        params[0]: Identifier[52,69] name="aaaaaaaaaaaString"
        params[1]: Identifier[73,90] name="bbbbbbbbbbbString"
        params[2]: Identifier[94,111] name="cccccccccccString"
        body: BlockStatement[115,133]
          body: ReturnStatement[119,131]
            argument: Literal[126,130] raw="null"
      arguments[1]: Literal[135,140] value="xyz" raw="\"xyz\""
  body[1]: ExpressionStatement[192,321]
    expression: CallExpression[192,320]
      callee: Identifier[192,213] name="exportDefaultWhatever"
      arguments[0]: FunctionExpression[214,312]
        params[0]: Identifier[227,244] name="aaaaaaaaaaaString"
        params[1]: Identifier[252,269] name="bbbbbbbbbbbString"
        params[2]: Identifier[273,290] name="cccccccccccString"
        body: BlockStatement[294,312]
          body: ReturnStatement[298,310]
            argument: Literal[305,309] raw="null"
      arguments[1]: Literal[314,319] value="xyz" raw="\"xyz\""
```

## prints {"mode":"beautify"}: code

```
exportDefaultWhatever(
  function (aaaaaaaaaaaString, bbbbbbbbbbbString, cccccccccccString) {
    return null;
  },
  "xyz"
);
exportDefaultWhatever(
  function (aaaaaaaaaaaString, bbbbbbbbbbbString, cccccccccccString) {
    return null;
  },
  "xyz"
);
```

## prints {"mode":"minify"}: code

```
exportDefaultWhatever(function(aaaaaaaaaaaString,bbbbbbbbbbbString,cccccccccccString){return null},"xyz");exportDefaultWhatever(function(aaaaaaaaaaaString,bbbbbbbbbbbString,cccccccccccString){return null},"xyz");
```

## prints {"mode":"copy"}: code

```
/* version 1 */

exportDefaultWhatever(function (
  aaaaaaaaaaaString,
  bbbbbbbbbbbString,
  cccccccccccString,
) {
  return null;
}, "xyz");

/* version 2 (only difference is that `//`) */

exportDefaultWhatever(function (
  aaaaaaaaaaaString,  //
  bbbbbbbbbbbString,
  cccccccccccString,
) {
  return null;
}, "xyz");

```
