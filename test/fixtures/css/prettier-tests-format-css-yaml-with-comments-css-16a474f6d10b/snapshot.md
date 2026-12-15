## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,16] whitespace[16,17] ident[17,28] colon[28,29] whitespace[29,30] ident[30,41] whitespace[41,42] delim[42,43] whitespace[43,44] ident[44,48] whitespace[48,49] ident[49,51] whitespace[51,52] ident[52,53] whitespace[53,54] ident[54,61] whitespace[61,62] ident[62,65] whitespace[65,67] ident[67,68] whitespace[68,69] left-curly-bracket[69,70] whitespace[70,75] ident[75,80] colon[80,81] whitespace[81,82] ident[82,85] semicolon[85,86] whitespace[86,87] right-curly-bracket[87,88] end=88
```

## parses: tree

```
Stylesheet[0,88]
  rules: QualifiedRule[0,88] block[69,88]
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
    prelude[12]: Delim[42,43] value="#"
    prelude[13]: Whitespace[43,44] value=" "
    prelude[14]: Ident[44,48] value="This"
    prelude[15]: Whitespace[48,49] value=" "
    prelude[16]: Ident[49,51] value="is"
    prelude[17]: Whitespace[51,52] value=" "
    prelude[18]: Ident[52,53] value="a"
    prelude[19]: Whitespace[53,54] value=" "
    prelude[20]: Ident[54,61] value="comment"
    prelude[21]: Whitespace[61,62] value="\n"
    prelude[22]: Ident[62,65] value="---"
    prelude[23]: Whitespace[65,67] value="\n\n"
    prelude[24]: Ident[67,68] value="a"
    prelude[25]: Whitespace[68,69] value=" "
    declarations: Declaration[75,85] name="color" name[75,80] value[82,85]
      value: Ident[82,85] value="red"
```

## prints {"mode":"beautify"}: code

```
--- title: Title description: Description # This is a comment --- a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
--- title: Title description: Description # This is a comment --- a{color:red}
```

## prints {"mode":"copy"}: code

```
---
title: Title
description: Description
# This is a comment
---

a {
    color: red;
}
```
