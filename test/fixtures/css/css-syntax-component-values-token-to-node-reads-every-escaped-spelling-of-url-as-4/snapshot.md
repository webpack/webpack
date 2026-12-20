## tokenizes: tokens

```
url[0,16|10,15] end=16
```

## parses: tree

```
Stylesheet[0,16]
```

## parses: errors

```
error[16,16]:eof-in-qualified-rule
```

## parses {"entry":"parseAComponentValue"}: tree

```
Url[0,16] value="a.png" value[10,15]
```

## prints {"mode":"copy"}: code

```
\000075rl(a.png)
```
