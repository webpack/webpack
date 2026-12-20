## tokenizes: tokens

```
url[0,34|28,33] end=34
```

## parses: tree

```
Stylesheet[0,34]
```

## parses: errors

```
error[34,34]:eof-in-qualified-rule
```

## parses {"entry":"parseAComponentValue"}: tree

```
Url[0,34] value="a.png" value[28,33]
```

## prints {"mode":"copy"}: code

```
\\000075\r
\\000072\r
\\00006c\r
(a.png)
```
