## tokenizes: tokens

```
error[10,10]:eof-in-url url[0,10|4,7] end=10
```

## parses: tree

```
Stylesheet[0,10]
```

## parses: errors

```
error[10,10]:eof-in-url error[10,10]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
url(abc   
```
