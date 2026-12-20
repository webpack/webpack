## tokenizes: tokens

```
ident[0,1] at-keyword[1,9|2,9] whitespace[9,10] string[10,17|11,16] semicolon[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
```

## parses: errors

```
error[18,18]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
﻿@charset "utf-8";
```
