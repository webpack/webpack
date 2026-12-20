## tokenizes: tokens

```
colon[0,1] function[1,11|1,10] string[11,20|12,19] right-parenthesis[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
```

## parses: errors

```
error[21,21]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
:nth-child(" 2n+ 1 ")
```
