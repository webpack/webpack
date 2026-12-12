## tokenizes: tokens

```
bad-url[0,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
```

## parses: errors

```
error[11,11]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
url(a b\)c)
```
