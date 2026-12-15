## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,16] whitespace[16,17] ident[17,28] colon[28,29] whitespace[29,30] ident[30,41] whitespace[41,42] ident[42,45] whitespace[45,46] ident[46,47] whitespace[47,48] left-curly-bracket[48,49] whitespace[49,54] ident[54,59] colon[59,60] whitespace[60,61] ident[61,64] semicolon[64,65] whitespace[65,66] right-curly-bracket[66,67] whitespace[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules: QualifiedRule[0,67] block[48,67]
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
    prelude[14]: Ident[46,47] value="a"
    prelude[15]: Whitespace[47,48] value=" "
    declarations: Declaration[54,64] name="color" name[54,59] value[61,64]
      value: Ident[61,64] value="red"
```

## prints {"mode":"beautify"}: code

```
--- title: Title description: Description --- a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
--- title: Title description: Description --- a{color:red}
```

## prints {"mode":"copy"}: code

```
---
title: Title
description: Description
---
a {
    color: red;
}

```
