## tokenizes: tokens

```
ident[0,7] colon[7,8] whitespace[8,9] function[9,14|9,13] function[14,18|14,17] ident[18,23] comma[23,24] whitespace[24,25] dimension[25,28|25,26|26,28]integer right-parenthesis[28,29] whitespace[29,30] delim[30,31] whitespace[31,32] dimension[32,36|32,34|34,36]integer right-parenthesis[36,37] whitespace[37,38] dimension[38,41|38,39|39,41]integer semicolon[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
```

## parses: errors

```
error[42,42]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
padding: calc(var(--foo, 0in) + 10px) 0px;
```
