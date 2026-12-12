## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,7] delim[7,8] warning[18,19]:newline-in-string bad-string[8,18|9,18] whitespace[18,19] ident[19,29] error[48,48]:eof-in-string string[29,48|30,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
```

## parses: errors

```
warning[18,19]:newline-in-string error[48,48]:eof-in-string error[48,48]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
"a[title=\"irregular\fwhitespace\"] { color: pink; }"
```
