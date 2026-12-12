## tokenizes: tokens

```
ident[0,7] colon[7,8] whitespace[8,9] function[9,14|9,13] function[14,18|14,17] ident[18,23] comma[23,24] whitespace[24,25] dimension[25,28|25,26|26,28]integer right-parenthesis[28,29] whitespace[29,30] delim[30,31] whitespace[31,32] dimension[32,36|32,34|34,36]integer right-parenthesis[36,37] whitespace[37,38] number[38,39]integer end=39
```

## parses: tree

```
Stylesheet[0,39]
```

## parses: errors

```
error[39,39]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
padding: calc(var(--foo, 0px) + 10px) 0
```
