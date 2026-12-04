## tokenizes: tokens

```
{[0,1] ;[1,2] name[2,3] ([3,4] )[4,5] }[5,6] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: BlockStatement[0,6]
    body[0]: EmptyStatement[1,2]
    body[1]: ExpressionStatement[2,5]
      expression: CallExpression[2,5]
        callee: Identifier[2,3] name="f"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
{f()}
```

## prints {"mode":"beautify","compress":false,"mangle":false}: code

```
{
f();
}
```
