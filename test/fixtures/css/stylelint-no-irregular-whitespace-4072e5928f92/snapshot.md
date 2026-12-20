## tokenizes: tokens

```
colon[0,1] function[1,6|1,5] string[6,14|7,13] right-parenthesis[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
```

## parses: errors

```
error[15,15]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
:lang("en us ")
```
