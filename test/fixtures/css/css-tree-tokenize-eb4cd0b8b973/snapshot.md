## tokenizes: tokens

```
warning[6,7]:invalid-escape bad-url[0,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
```

## parses: errors

```
warning[6,7]:invalid-escape error[10,10]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
url(ab\
c)
```
