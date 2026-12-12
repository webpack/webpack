## tokenizes: tokens

```
{[0,1] name[2,3] ++/--[4,6] name[6,7] }[8,9] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: BlockStatement[0,9]
    body[0]: ExpressionStatement[2,3]
      expression: Identifier[2,3] name="x"
    body[1]: ExpressionStatement[4,7]
      expression: UpdateExpression[4,7] prefix operator="--"
        argument: Identifier[6,7] name="y"
```

## prints {"mode":"beautify"}: code

```
{
  x;
  --y;
}
```

## prints {"mode":"minify"}: code

```
{x;--y}
```

## prints {"mode":"copy"}: code

```
{ x
--y }

```
