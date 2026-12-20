## tokenizes: tokens

```
url[0,31|25,30] end=31
```

## parses: tree

```
Stylesheet[0,31]
```

## parses: errors

```
error[31,31]:eof-in-qualified-rule
```

## parses {"entry":"parseAComponentValue"}: tree

```
Url[0,31] value="a.png" value[25,30]
```

## prints {"mode":"copy"}: code

```
\000075
\000072
\00006c
(a.png)
```
