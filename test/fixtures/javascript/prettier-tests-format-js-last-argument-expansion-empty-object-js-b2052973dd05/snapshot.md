## tokenizes: tokens

```
name[0,4] ([4,5] name[5,10] ,[10,11] name[12,18] ,[18,19] name[20,25] ,[25,26] name[27,33] ,[33,34] name[35,40] ,[40,41] name[42,82] ,[82,83] {[84,85] comment[88,98|90,98|88,90]// }[99,100] )[100,101] name[103,107] ([107,108] {[108,109] comment[112,122|114,122|112,114]// }[123,124] )[124,125] name[127,131] ([131,132] {[135,136] }[136,137] comment[138,148|140,148|138,140]// )[149,150] name[152,156] ([156,157] {[160,161] }[161,162] comment[165,175|167,175|165,167]// )[176,177] name[179,183] ([183,184] comment[187,197|189,197|187,189]// {[200,201] }[201,202] )[203,204] end=205
```

## parses: tree

```
Program[0,205] sourceType="module"
  body[0]: ExpressionStatement[0,101]
    expression: CallExpression[0,101]
      callee: Identifier[0,4] name="func"
      arguments[0]: Identifier[5,10] name="first"
      arguments[1]: Identifier[12,18] name="second"
      arguments[2]: Identifier[20,25] name="third"
      arguments[3]: Identifier[27,33] name="fourth"
      arguments[4]: Identifier[35,40] name="fifth"
      arguments[5]: Identifier[42,82] name="aReallyLongArgumentsListToForceItToBreak"
      arguments[6]: ObjectExpression[84,100]
  body[1]: ExpressionStatement[103,125]
    expression: CallExpression[103,125]
      callee: Identifier[103,107] name="func"
      arguments: ObjectExpression[108,124]
  body[2]: ExpressionStatement[127,150]
    expression: CallExpression[127,150]
      callee: Identifier[127,131] name="func"
      arguments: ObjectExpression[135,137]
  body[3]: ExpressionStatement[152,177]
    expression: CallExpression[152,177]
      callee: Identifier[152,156] name="func"
      arguments: ObjectExpression[160,162]
  body[4]: ExpressionStatement[179,204]
    expression: CallExpression[179,204]
      callee: Identifier[179,183] name="func"
      arguments: ObjectExpression[200,202]
```

## prints {"mode":"beautify"}: code

```
func(
  first,
  second,
  third,
  fourth,
  fifth,
  aReallyLongArgumentsListToForceItToBreak,
  {}
);

func({});

func({});

func({});

func({});
```

## prints {"mode":"minify"}: code

```
func(first,second,third,fourth,fifth,aReallyLongArgumentsListToForceItToBreak,{});func({});func({});func({});func({});
```

## prints {"mode":"copy"}: code

```
func(first, second, third, fourth, fifth, aReallyLongArgumentsListToForceItToBreak, {
  // comment
})

func({
  // comment
})

func(
  {} // comment
)

func(
  {}
  // comment
)

func(
  // comment
  {}
)

```
