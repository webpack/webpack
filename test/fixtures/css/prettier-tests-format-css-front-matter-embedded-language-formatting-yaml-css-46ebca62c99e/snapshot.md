## tokenizes: tokens

```
ident[0,7] whitespace[7,9] ident[9,14] colon[14,15] whitespace[15,16] ident[16,21] whitespace[21,22] ident[22,26] colon[26,27] whitespace[27,28] ident[28,32] whitespace[32,34] ident[34,37] whitespace[37,39] ident[39,40] whitespace[40,41] left-curly-bracket[41,42] right-curly-bracket[42,43] whitespace[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,43] block[41,43]
    prelude[0]: Ident[0,7] value="---yaml"
    prelude[1]: Whitespace[7,9] value="\n\n"
    prelude[2]: Ident[9,14] value="title"
    prelude[3]: Colon[14,15] value=":"
    prelude[4]: Whitespace[15,16] value=" "
    prelude[5]: Ident[16,21] value="Hello"
    prelude[6]: Whitespace[21,22] value="\n"
    prelude[7]: Ident[22,26] value="slug"
    prelude[8]: Colon[26,27] value=":"
    prelude[9]: Whitespace[27,28] value=" "
    prelude[10]: Ident[28,32] value="home"
    prelude[11]: Whitespace[32,34] value="\n\n"
    prelude[12]: Ident[34,37] value="---"
    prelude[13]: Whitespace[37,39] value="\n\n"
    prelude[14]: Ident[39,40] value="a"
    prelude[15]: Whitespace[40,41] value=" "
```

## prints {"mode":"beautify"}: code

```
---yaml title: Hello slug: home --- a {
}

```

## prints {"mode":"copy"}: code

```
---yaml

title: Hello
slug: home

---

a {}

```
