## tokenizes: tokens

```
warning[4,5]:newline-in-string bad-string[0,4|1,4] whitespace[4,6] ident[6,9] error[10,10]:eof-in-string string[9,10|10,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
```

## parses: errors

```
warning[4,5]:newline-in-string error[10,10]:eof-in-string error[10,10]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
"\"str\r\ning\""
```
