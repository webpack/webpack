## tokenizes: tokens

```
name[0,3] =[4,5] num[6,12]=1 ;[12,13] name[13,16] =[17,18] num[19,25]=1 ;[25,26] name[26,29] =[29,30] num[30,36]=1 ;[36,37] comment[38,92|40,92|38,40]// end=93
```

## parses: tree

```
Program[0,93] sourceType="module"
  body[0]: ExpressionStatement[0,13]
    expression: AssignmentExpression[0,12] operator="="
      left: Identifier[0,3] name="foo"
      right: Literal[6,12] value=1 raw="1.0000"
  body[1]: ExpressionStatement[13,26]
    expression: AssignmentExpression[13,25] operator="="
      left: Identifier[13,16] name="bar"
      right: Literal[19,25] value=1 raw="1.0000"
  body[2]: ExpressionStatement[26,37]
    expression: AssignmentExpression[26,36] operator="="
      left: Identifier[26,29] name="baz"
      right: Literal[30,36] value=1 raw="1.0000"
```

## prints {"mode":"beautify"}: code

```
foo = 1;
bar = 1;
baz = 1;
```

## prints {"mode":"minify"}: code

```
foo=1;bar=1;baz=1;
```

## prints {"mode":"copy"}: code

```
foo = 1.0000;bar = 1.0000;baz=1.0000;
// The range will be 26~13, should not format anything

```
