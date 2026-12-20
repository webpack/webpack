## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,7] whitespace[7,8] comment[8,21|10,19|8,10]/* whitespace[21,22] delim[22,23] ident[23,32] whitespace[32,33] left-curly-bracket[33,34] right-curly-bracket[34,35] whitespace[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,35] block[33,35]
    prelude[0]: Ident[0,3] value="---"
    prelude[1]: Whitespace[3,4] value="\n"
    prelude[2]: Ident[4,7] value="---"
    prelude[3]: Whitespace[7,8] value="\n"
    prelude[4]: Whitespace[21,22] value="\n"
    prelude[5]: Delim[22,23] value="."
    prelude[6]: Ident[23,32] value="something"
    prelude[7]: Whitespace[32,33] value="\n"
```

## prints {"mode":"beautify"}: code

```
---
---
/* comment */
.something {
}

```

## prints {"mode":"copy"}: code

```
---
---
/* comment */
.something
{}

```
