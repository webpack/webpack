## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,16] whitespace[16,17] ident[17,28] colon[28,29] whitespace[29,30] ident[30,41] whitespace[41,42] ident[42,45] whitespace[45,46] comment[46,59|48,57|46,48]/* whitespace[59,60] delim[60,61] ident[61,70] whitespace[70,71] left-curly-bracket[71,72] whitespace[72,73] right-curly-bracket[73,74] whitespace[74,75] end=75
```

## parses: tree

```
Stylesheet[0,75]
  rules: QualifiedRule[0,74] block[71,74]
    prelude[0]: Ident[0,3] value="---"
    prelude[1]: Whitespace[3,4] value="\n"
    prelude[2]: Ident[4,9] value="title"
    prelude[3]: Colon[9,10] value=":"
    prelude[4]: Whitespace[10,11] value=" "
    prelude[5]: Ident[11,16] value="Title"
    prelude[6]: Whitespace[16,17] value="\n"
    prelude[7]: Ident[17,28] value="description"
    prelude[8]: Colon[28,29] value=":"
    prelude[9]: Whitespace[29,30] value=" "
    prelude[10]: Ident[30,41] value="Description"
    prelude[11]: Whitespace[41,42] value="\n"
    prelude[12]: Ident[42,45] value="---"
    prelude[13]: Whitespace[45,46] value="\n"
    prelude[14]: Whitespace[59,60] value="\n"
    prelude[15]: Delim[60,61] value="."
    prelude[16]: Ident[61,70] value="something"
    prelude[17]: Whitespace[70,71] value=" "
```

## prints {"mode":"beautify"}: code

```
--- title: Title description: Description --- .something {}
```

## prints {"mode":"copy"}: code

```
---
title: Title
description: Description
---
/* comment */
.something {
}

```
