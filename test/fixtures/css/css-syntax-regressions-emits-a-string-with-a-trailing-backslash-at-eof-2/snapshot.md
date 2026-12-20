## tokenizes: tokens

```
function[0,4|0,3] error[7,7]:eof-in-string string[4,7|5,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
```

## parses: errors

```
error[7,7]:eof-in-string error[7,7]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
url('a\
```
