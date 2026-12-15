## tokenizes: tokens

```
ident[0,17] whitespace[17,18] ident[18,23] colon[23,24] whitespace[24,25] ident[25,30] whitespace[30,31] ident[31,42] colon[42,43] whitespace[43,44] ident[44,55] whitespace[55,56] ident[56,59] whitespace[59,60] comment[60,73|62,71|60,62]/* whitespace[73,74] delim[74,75] ident[75,84] whitespace[84,86] left-curly-bracket[86,87] right-curly-bracket[87,88] whitespace[88,89] end=89
```

## parses: tree

```
Stylesheet[0,89]
  rules: QualifiedRule[0,88] block[86,88]
    prelude[0]: Ident[0,17] value="---mycustomparser"
    prelude[1]: Whitespace[17,18] value="\n"
    prelude[2]: Ident[18,23] value="title"
    prelude[3]: Colon[23,24] value=":"
    prelude[4]: Whitespace[24,25] value=" "
    prelude[5]: Ident[25,30] value="Title"
    prelude[6]: Whitespace[30,31] value="\n"
    prelude[7]: Ident[31,42] value="description"
    prelude[8]: Colon[42,43] value=":"
    prelude[9]: Whitespace[43,44] value=" "
    prelude[10]: Ident[44,55] value="Description"
    prelude[11]: Whitespace[55,56] value="\n"
    prelude[12]: Ident[56,59] value="---"
    prelude[13]: Whitespace[59,60] value="\n"
    prelude[14]: Whitespace[73,74] value="\n"
    prelude[15]: Delim[74,75] value="."
    prelude[16]: Ident[75,84] value="something"
    prelude[17]: Whitespace[84,86] value=" \n"
```

## prints {"mode":"beautify"}: code

```
---mycustomparser
title: Title
description: Description
---
/* comment */
.something {
}

```

## prints {"mode":"copy"}: code

```
---mycustomparser
title: Title
description: Description
---
/* comment */
.something 
{}

```
