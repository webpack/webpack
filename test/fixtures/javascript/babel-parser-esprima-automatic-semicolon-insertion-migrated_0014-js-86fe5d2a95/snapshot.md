## tokenizes: tokens

```
{[0,1] throw[2,7] name[8,13] comment[13,23|15,23|13,15]// name[24,29] ;[29,30] }[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: BlockStatement[0,32]
    body[0]: ThrowStatement[2,13]
      argument: Identifier[8,13] name="error"
    body[1]: ExpressionStatement[24,30]
      expression: Identifier[24,29] name="error"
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
{ throw error// Comment
error; }

```
