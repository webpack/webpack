## tokenizes: tokens

```
{[0,1] name[2,5] }[6,7] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: BlockStatement[0,7]
    body: ExpressionStatement[2,5]
      expression: Identifier[2,5] name="foo"
```

## prints {"mode":"beautify"}: code

```
{
  foo;
}
```

## prints {"mode":"minify"}: code

```
{foo}
```

## prints {"mode":"copy"}: code

```
{ foo }

```
