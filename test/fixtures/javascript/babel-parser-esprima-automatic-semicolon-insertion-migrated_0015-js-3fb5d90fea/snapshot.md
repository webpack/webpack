## tokenizes: tokens

```
{[0,1] throw[2,7] name[8,13] comment[13,36|15,34|13,15]/* name[36,41] ;[41,42] }[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: BlockStatement[0,44]
    body[0]: ThrowStatement[2,13]
      argument: Identifier[8,13] name="error"
    body[1]: ExpressionStatement[36,42]
      expression: Identifier[36,41] name="error"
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
{ throw error/* Multiline
Comment */error; }

```
