## tokenizes: tokens

```
name[0,11] ([11,12] comment[14,32|16,32|14,16]// ([34,35] num[35,36] ,[36,37] num[38,39] )[39,40] )[41,42] name[44,45] =[45,46] ([46,47] comment[49,67|51,67|49,51]// ([69,70] num[70,71] ,[71,72] num[73,74] )[74,75] )[76,77] end=78
```

## parses: tree

```
Program[0,78] sourceType="module"
  body[0]: ExpressionStatement[0,42]
    expression: CallExpression[0,42]
      callee: Identifier[0,11] name="oneArgument"
      arguments: SequenceExpression[35,39]
        expressions[0]: Literal[35,36] value=0 raw="0"
        expressions[1]: Literal[38,39] value=1 raw="1"
  body[1]: ExpressionStatement[44,77]
    expression: AssignmentExpression[44,77] operator="="
      left: Identifier[44,45] name="a"
      right: SequenceExpression[70,74]
        expressions[0]: Literal[70,71] value=0 raw="0"
        expressions[1]: Literal[73,74] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
oneArgument((0, 1));

a = (0, 1);
```

## prints {"mode":"minify"}: code

```
oneArgument((0,1));a=(0,1);
```

## prints {"mode":"copy"}: code

```
oneArgument(
 // prettier-ignore
 (0, 1)
)

a=(
 // prettier-ignore
 (0, 1)
)

```
