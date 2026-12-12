## tokenizes: tokens

```
name[0,2] ([2,3] typeof[3,9] true[10,14] ,[14,15] typeof[16,22] [[23,24] num[24,25] ][25,26] ,[26,27] typeof[28,34] null[35,39] ,[39,40] typeof[41,47] regexp[48,51|49,50]=/r/ ,[51,52] typeof[53,59] [[60,61] name[61,62] ][62,63] ,[63,64] typeof[65,71] name[72,73] .[73,74] name[74,75] .[75,76] name[76,77] ,[77,78] typeof[79,85] name[86,87] ?.[87,89] name[89,90] )[90,91] ;[91,92] end=92
```

## parses: tree

```
Program[0,92] sourceType="module"
  body: ExpressionStatement[0,92]
    expression: CallExpression[0,91]
      callee: Identifier[0,2] name="fn"
      arguments[0]: UnaryExpression[3,14] prefix operator="typeof"
        argument: Literal[10,14] value=true raw="true"
      arguments[1]: UnaryExpression[16,26] prefix operator="typeof"
        argument: ArrayExpression[23,26]
          elements: Literal[24,25] value=1 raw="1"
      arguments[2]: UnaryExpression[28,39] prefix operator="typeof"
        argument: Literal[35,39] raw="null"
      arguments[3]: UnaryExpression[41,51] prefix operator="typeof"
        argument: Literal[48,51] raw="/r/"
      arguments[4]: UnaryExpression[53,63] prefix operator="typeof"
        argument: ArrayExpression[60,63]
          elements: Identifier[61,62] name="x"
      arguments[5]: UnaryExpression[65,77] prefix operator="typeof"
        argument: MemberExpression[72,77]
          object: MemberExpression[72,75]
            object: Identifier[72,73] name="a"
            property: Identifier[74,75] name="b"
          property: Identifier[76,77] name="c"
      arguments[6]: UnaryExpression[79,90] prefix operator="typeof"
        argument: ChainExpression[86,90]
          expression: MemberExpression[86,90] optional
            object: Identifier[86,87] name="a"
            property: Identifier[89,90] name="b"
```

## prints {"mode":"beautify"}: code

```
fn(
  typeof true,
  typeof [1],
  typeof null,
  typeof /r/,
  typeof [x],
  typeof a.b.c,
  typeof a?.b
);
```

## prints {"mode":"minify"}: code

```
fn(typeof true,typeof[1],typeof null,typeof/r/,typeof[x],typeof a.b.c,typeof a?.b);
```

## prints {"mode":"copy"}: code

```
fn(typeof true, typeof [1], typeof null, typeof /r/, typeof [x], typeof a.b.c, typeof a?.b);
```
