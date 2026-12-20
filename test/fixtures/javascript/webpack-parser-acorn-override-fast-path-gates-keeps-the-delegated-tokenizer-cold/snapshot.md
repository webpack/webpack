## tokenizes: tokens

```
name[0,1] ==/!=/===/!==[2,5] name[6,7] &&[8,10] ([11,12] name[12,13] _=[14,18] name[19,20] )[20,21] **[22,24] num[25,26] ;[26,27] comment[28,35|30,33|28,30]/* name[36,37] _=[38,41] name[42,43] ;[43,44] comment[45,56|47,56|45,47]// name[58,59] <</>>/>>>[60,63] num[64,65] ;[65,66] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body[0]: ExpressionStatement[0,27]
    expression: LogicalExpression[0,26] operator="&&"
      left: BinaryExpression[0,7] operator="==="
        left: Identifier[0,1] name="a"
        right: Identifier[6,7] name="b"
      right: BinaryExpression[11,26] operator="**"
        left: AssignmentExpression[12,20] operator=">>>="
          left: Identifier[12,13] name="c"
          right: Identifier[19,20] name="d"
        right: Literal[25,26] value=2 raw="2"
  body[1]: ExpressionStatement[36,44]
    expression: AssignmentExpression[36,43] operator="??="
      left: Identifier[36,37] name="x"
      right: Identifier[42,43] name="y"
  body[2]: ExpressionStatement[58,66]
    expression: BinaryExpression[58,65] operator=">>>"
      left: Identifier[58,59] name="z"
      right: Literal[64,65] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
a === b && (c >>>= d) ** 2;
x ??= y;
z >>> 1;
```

## prints {"mode":"minify"}: code

```
a===b&&(c>>>=d)**2;x??=y;z>>>1;
```

## prints {"mode":"copy"}: code

```
a === b && (c >>>= d) ** 2; /* c */ x ??= y; // trailing
 z >>> 1;
```
