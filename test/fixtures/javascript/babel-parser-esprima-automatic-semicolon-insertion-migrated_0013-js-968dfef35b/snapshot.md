## tokenizes: tokens

```
{[0,1] throw[2,7] name[8,13] name[14,19] ;[19,20] }[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: BlockStatement[0,22]
    body[0]: ThrowStatement[2,13]
      argument: Identifier[8,13] name="error"
    body[1]: ExpressionStatement[14,20]
      expression: Identifier[14,19] name="error"
```

## prints {"mode":"beautify"}: code

```
{
  throw error;
  error;
}
```

## prints {"mode":"minify"}: code

```
{throw error;error}
```

## prints {"mode":"copy"}: code

```
{ throw error
error; }

```
