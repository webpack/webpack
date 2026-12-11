## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,6] delim[6,7] error[23,23]:eof-in-string string[7,23|8,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
```

## parses: errors

```
error[23,23]:eof-in-string error[23,23]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
a[href="wow]{color:red}
```
