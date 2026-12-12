## tokenizes: tokens

```
url[0,28|22,27] end=28
```

## parses: tree

```
Stylesheet[0,28]
```

## parses: errors

```
error[28,28]:eof-in-qualified-rule
```

## parses {"entry":"parseAComponentValue"}: tree

```
Url[0,28] value="a.png" value[22,27]
```

## prints {"mode":"copy"}: code

```
\000075\000072\00006c(a.png)
```
