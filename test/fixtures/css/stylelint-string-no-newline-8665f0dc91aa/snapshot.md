## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,6] delim[6,7] delim[7,8] warning[12,13]:newline-in-string bad-string[8,12|9,12] whitespace[12,14] ident[14,17] error[22,22]:eof-in-string string[17,22|18,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
```

## parses: errors

```
warning[12,13]:newline-in-string error[22,22]:eof-in-string error[22,22]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
"a[href^='foo\r\nbar'] {}"
```
