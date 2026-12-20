## tokenizes: tokens

```
name[0,5] ;[5,6] name[7,11] ;[11,12] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body[0]: ExpressionStatement[0,6]
    expression: Identifier[0,5] name="fetch"
  body[1]: ExpressionStatement[7,12]
    expression: Identifier[7,11] name="kept"
```

## prints {"mode":"beautify"}: code

```
fetch;
kept;
```

## prints {"mode":"minify"}: code

```
fetch;kept;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
kept;
```

## prints {"mode":"copy"}: code

```
fetch;
kept;

```
