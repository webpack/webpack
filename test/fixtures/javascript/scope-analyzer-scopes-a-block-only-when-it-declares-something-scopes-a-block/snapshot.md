## tokenizes: tokens

```
{[0,1] name[2,3] ;[3,4] }[5,6] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: BlockStatement[0,6]
    body: ExpressionStatement[2,4]
      expression: Identifier[2,3] name="x"
```

## prints {"mode":"beautify"}: code

```
{
  x;
}
```

## prints {"mode":"minify"}: code

```
{x}
```

## prints {"mode":"copy"}: code

```
{ x; }
```
