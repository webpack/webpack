## tokenizes: tokens

```
url[0,10|4,9] end=10
```

## parses: tree

```
Stylesheet[0,10]
```

## parses: errors

```
error[10,10]:eof-in-qualified-rule
```

## parses {"entry":"parseAComponentValue"}: tree

```
Url[0,10] value="a.png" value[4,9]
```

## prints {"mode":"copy"}: code

```
URL(a.png)
```
