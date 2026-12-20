## tokenizes: tokens

```
comment[0,4|4,4|0,4]<!-- ;[5,6] end=6
```

## parses: tree

```
Program[0,6] sourceType="script"
  body: EmptyStatement[5,6]
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:0)
```
