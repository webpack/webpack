## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,16] whitespace[16,17] ident[17,20] whitespace[20,22] comment[22,43|24,41|22,24]/* whitespace[43,44] delim[44,45] ident[45,48] whitespace[48,49] left-curly-bracket[49,50] right-curly-bracket[50,51] whitespace[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,51] block[49,51]
    prelude[0]: Ident[0,3] value="---"
    prelude[1]: Whitespace[3,4] value="\n"
    prelude[2]: Ident[4,9] value="hello"
    prelude[3]: Colon[9,10] value=":"
    prelude[4]: Whitespace[10,11] value=" "
    prelude[5]: Ident[11,16] value="world"
    prelude[6]: Whitespace[16,17] value="\n"
    prelude[7]: Ident[17,20] value="---"
    prelude[8]: Whitespace[20,22] value="\n\n"
    prelude[9]: Whitespace[43,44] value="\n"
    prelude[10]: Delim[44,45] value="."
    prelude[11]: Ident[45,48] value="foo"
    prelude[12]: Whitespace[48,49] value=" "
```

## prints {"mode":"beautify"}: code

```
---
hello: world
---
/* prettier-ignore */
.foo {
}

```

## prints {"mode":"copy"}: code

```
---
hello: world
---

/* prettier-ignore */
.foo {}

```
