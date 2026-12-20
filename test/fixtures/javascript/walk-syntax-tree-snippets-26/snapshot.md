## tokenizes: tokens

```
name[0,2] ([2,3] string[3,8|4,7]="a-b" .[8,9] name[9,14] ([14,15] string[15,18|16,17]="-" )[18,19] ,[19,20] string[21,26|22,25]="a-b" .[26,27] name[27,32] ([32,33] regexp[33,36|34,35]=/-/ )[36,37] ,[37,38] string[39,43|40,42]="ab" .[43,44] name[44,50] ([50,51] num[51,52] ,[52,53] num[54,55] )[55,56] ,[56,57] string[58,62|59,61]="ab" .[62,63] name[63,68] ([68,69] num[69,70] ,[70,71] num[72,73] )[73,74] ,[74,75] string[76,80|77,79]="ab" .[80,81] name[81,90] ([90,91] name[91,92] )[92,93] )[93,94] ;[94,95] end=95
```

## parses: tree

```
Program[0,95] sourceType="module"
  body: ExpressionStatement[0,95]
    expression: CallExpression[0,94]
      callee: Identifier[0,2] name="fn"
      arguments[0]: CallExpression[3,19]
        callee: MemberExpression[3,14]
          object: Literal[3,8] value="a-b" raw="\"a-b\""
          property: Identifier[9,14] name="split"
        arguments: Literal[15,18] value="-" raw="\"-\""
      arguments[1]: CallExpression[21,37]
        callee: MemberExpression[21,32]
          object: Literal[21,26] value="a-b" raw="\"a-b\""
          property: Identifier[27,32] name="split"
        arguments: Literal[33,36] raw="/-/"
      arguments[2]: CallExpression[39,56]
        callee: MemberExpression[39,50]
          object: Literal[39,43] value="ab" raw="\"ab\""
          property: Identifier[44,50] name="substr"
        arguments[0]: Literal[51,52] value=1 raw="1"
        arguments[1]: Literal[54,55] value=1 raw="1"
      arguments[3]: CallExpression[58,74]
        callee: MemberExpression[58,68]
          object: Literal[58,62] value="ab" raw="\"ab\""
          property: Identifier[63,68] name="slice"
        arguments[0]: Literal[69,70] value=0 raw="0"
        arguments[1]: Literal[72,73] value=1 raw="1"
      arguments[4]: CallExpression[76,93]
        callee: MemberExpression[76,90]
          object: Literal[76,80] value="ab" raw="\"ab\""
          property: Identifier[81,90] name="substring"
        arguments: Identifier[91,92] name="x"
```

## prints {"mode":"beautify"}: code

```
fn(
  "a-b".split("-"),
  "a-b".split(/-/),
  "ab".substr(1, 1),
  "ab".slice(0, 1),
  "ab".substring(x)
);
```

## prints {"mode":"minify"}: code

```
fn("a-b".split("-"),"a-b".split(/-/),"ab".substr(1,1),"ab".slice(0,1),"ab".substring(x));
```

## prints {"mode":"copy"}: code

```
fn("a-b".split("-"), "a-b".split(/-/), "ab".substr(1, 1), "ab".slice(0, 1), "ab".substring(x));
```
