## tokenizes: tokens

```
name[0,2] ([2,3] string[3,6|4,5]="a" .[6,7] name[7,13] ([13,14] string[14,17|15,16]="b" ,[17,18] num[19,20] ,[20,21] name[22,23] )[23,24] ,[24,25] string[26,30|27,29]="ab" .[30,31] name[31,37] ([37,38] num[38,39] )[39,40] ,[40,41] string[42,47|43,46]="abc" .[47,48] name[48,57] ([57,58] num[58,59] ,[59,60] num[61,62] )[62,63] ,[63,64] string[65,70|66,69]="abc" .[70,71] name[71,76] ([76,77] +/-[77,78] num[78,79] )[79,80] )[80,81] ;[81,82] end=82
```

## parses: tree

```
Program[0,82] sourceType="module"
  body: ExpressionStatement[0,82]
    expression: CallExpression[0,81]
      callee: Identifier[0,2] name="fn"
      arguments[0]: CallExpression[3,24]
        callee: MemberExpression[3,13]
          object: Literal[3,6] value="a" raw="\"a\""
          property: Identifier[7,13] name="concat"
        arguments[0]: Literal[14,17] value="b" raw="\"b\""
        arguments[1]: Literal[19,20] value=1 raw="1"
        arguments[2]: Identifier[22,23] name="x"
      arguments[1]: CallExpression[26,40]
        callee: MemberExpression[26,37]
          object: Literal[26,30] value="ab" raw="\"ab\""
          property: Identifier[31,37] name="substr"
        arguments: Literal[38,39] value=1 raw="1"
      arguments[2]: CallExpression[42,63]
        callee: MemberExpression[42,57]
          object: Literal[42,47] value="abc" raw="\"abc\""
          property: Identifier[48,57] name="substring"
        arguments[0]: Literal[58,59] value=1 raw="1"
        arguments[1]: Literal[61,62] value=2 raw="2"
      arguments[3]: CallExpression[65,80]
        callee: MemberExpression[65,76]
          object: Literal[65,70] value="abc" raw="\"abc\""
          property: Identifier[71,76] name="slice"
        arguments: UnaryExpression[77,79] prefix operator="-"
          argument: Literal[78,79] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
fn(
  "a".concat("b", 1, x),
  "ab".substr(1),
  "abc".substring(1, 2),
  "abc".slice(-1)
);
```

## prints {"mode":"minify"}: code

```
fn("a".concat("b",1,x),"ab".substr(1),"abc".substring(1,2),"abc".slice(-1));
```

## prints {"mode":"copy"}: code

```
fn("a".concat("b", 1, x), "ab".substr(1), "abc".substring(1, 2), "abc".slice(-1));
```
