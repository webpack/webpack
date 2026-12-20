## tokenizes: tokens

```
throw[0,5] name[6,7] ;[7,8] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ThrowStatement[0,8]
    argument: Identifier[6,7] name="x"
```

## prints {"mode":"beautify"}: code

```
throw x;
```

## prints {"mode":"copy"}: code

```
throw x;

```
