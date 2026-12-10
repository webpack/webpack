## tokenizes: tokens

```
throw[0,5] name[6,7] ;[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ThrowStatement[0,8]
    argument: Identifier[6,7] name="a"
```

## prints {"mode":"beautify"}: code

```
throw a;
```
