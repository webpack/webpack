## tokenizes: tokens

```
url[0,13|7,12] end=13
```

## parses: tree

```
Stylesheet[0,13]
```

## parses: errors

```
error[13,13]:eof-in-qualified-rule
```

## parses {"entry":"parseAComponentValue"}: tree

```
Url[0,13] value="a.png" value[7,12]
```

## prints {"mode":"copy"}: code

```
\75 rl(a.png)
```
