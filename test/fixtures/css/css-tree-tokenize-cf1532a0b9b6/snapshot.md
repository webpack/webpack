## tokenizes: tokens

```
function[0,4|0,3] string[4,9|5,8] right-parenthesis[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
```

## parses: errors

```
error[10,10]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
url("abc")
```
