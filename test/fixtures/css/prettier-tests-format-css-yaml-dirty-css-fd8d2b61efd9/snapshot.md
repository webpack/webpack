## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,15] ident[15,20] whitespace[20,21] ident[21,22] colon[22,23] whitespace[23,43] delim[43,44] whitespace[44,45] number[45,48]integer whitespace[48,61] delim[61,62] whitespace[62,63] number[63,66]integer whitespace[66,67] ident[67,70] whitespace[70,72] delim[72,73] ident[73,78] whitespace[78,79] left-curly-bracket[79,80] whitespace[80,84] right-curly-bracket[84,85] whitespace[85,86] end=86
```

## parses: tree

```
Stylesheet[0,86]
  rules: QualifiedRule[0,85] block[79,85]
    prelude[0]: Ident[0,3] value="---"
    prelude[1]: Whitespace[3,4] value="\n"
    prelude[2]: Ident[4,9] value="hello"
    prelude[3]: Colon[9,10] value=":"
    prelude[4]: Whitespace[10,15] value="     "
    prelude[5]: Ident[15,20] value="world"
    prelude[6]: Whitespace[20,21] value="\n"
    prelude[7]: Ident[21,22] value="a"
    prelude[8]: Colon[22,23] value=":"
    prelude[9]: Whitespace[23,43] value="       \n            "
    prelude[10]: Delim[43,44] value="-"
    prelude[11]: Whitespace[44,45] value=" "
    prelude[12]: Number[45,48] value=123 integer value[45,48]
    prelude[13]: Whitespace[48,61] value="\n            "
    prelude[14]: Delim[61,62] value="-"
    prelude[15]: Whitespace[62,63] value=" "
    prelude[16]: Number[63,66] value=666 integer value[63,66]
    prelude[17]: Whitespace[66,67] value="\n"
    prelude[18]: Ident[67,70] value="---"
    prelude[19]: Whitespace[70,72] value="\n\n"
    prelude[20]: Delim[72,73] value="."
    prelude[21]: Ident[73,78] value="class"
    prelude[22]: Whitespace[78,79] value=" "
```

## prints {"mode":"beautify"}: code

```
--- hello: world a: - 123 - 666 --- .class {
}

```

## prints {"mode":"copy"}: code

```
---
hello:     world
a:       
            - 123
            - 666
---

.class {



}

```
