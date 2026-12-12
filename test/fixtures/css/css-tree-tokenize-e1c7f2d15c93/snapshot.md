## tokenizes: tokens

```
warning[4,5]:newline-in-string bad-string[0,4|1,4] whitespace[4,5] ident[5,8] error[9,9]:eof-in-string string[8,9|9,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
```

## parses: errors

```
warning[4,5]:newline-in-string error[9,9]:eof-in-string error[9,9]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
"\"str\fing\""
```
