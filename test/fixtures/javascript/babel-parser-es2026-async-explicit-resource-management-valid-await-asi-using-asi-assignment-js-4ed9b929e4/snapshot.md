## tokenizes: tokens

```
{[0,1] name[4,9] name[12,17] name[20,25] =[26,27] name[28,29] ([29,30] )[30,31] ;[31,32] }[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: BlockStatement[0,34]
    body[0]: ExpressionStatement[4,17]
      expression: AwaitExpression[4,17]
        argument: Identifier[12,17] name="using"
    body[1]: ExpressionStatement[20,32]
      expression: AssignmentExpression[20,31] operator="="
        left: Identifier[20,25] name="using"
        right: CallExpression[28,31]
          callee: Identifier[28,29] name="h"
```

## prints {"mode":"beautify"}: code

```
{
  await using;
  using = h();
}
```

## prints {"mode":"minify"}: code

```
{await using;using=h()}
```

## parses {"options":{"sourceType":"script"}}: tree

```
Program[0,35] sourceType="script"
  body: BlockStatement[0,34]
    body[0]: ExpressionStatement[4,9]
      expression: Identifier[4,9] name="await"
    body[1]: ExpressionStatement[12,17]
      expression: Identifier[12,17] name="using"
    body[2]: ExpressionStatement[20,32]
      expression: AssignmentExpression[20,31] operator="="
        left: Identifier[20,25] name="using"
        right: CallExpression[28,31]
          callee: Identifier[28,29] name="h"
```

## prints {"mode":"copy"}: code

```
{
  await
  using
  using = h();
}

```
