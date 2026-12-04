## tokenizes: tokens

```
{[0,1] name[2,5] }[6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: BlockStatement[0,7]
    body: ExpressionStatement[2,5]
      expression: Identifier[2,5] name="foo"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
{foo}
```
