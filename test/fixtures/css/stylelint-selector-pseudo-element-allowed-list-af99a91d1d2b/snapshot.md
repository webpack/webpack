## tokenizes: tokens

```
comment[0,15|2,13|0,2]/* whitespace[15,16] ident[16,17] colon[17,18] colon[18,19] ident[19,24] comma[24,25] whitespace[25,26] comment[26,41|28,39|26,28]/* whitespace[41,42] ident[42,43] colon[43,44] colon[44,45] ident[45,50] comma[50,51] whitespace[51,52] comment[52,67|54,65|52,54]/* whitespace[67,68] ident[68,69] colon[69,70] colon[70,71] ident[71,76] whitespace[76,77] left-curly-bracket[77,78] right-curly-bracket[78,79] end=79
```

## parses: tree

```
Stylesheet[15,79]
  rules: QualifiedRule[16,79] block[77,79]
    prelude[0]: Ident[16,17] value="a"
    prelude[1]: Colon[17,18] value=":"
    prelude[2]: Colon[18,19] value=":"
    prelude[3]: Ident[19,24] value="after"
    prelude[4]: Comma[24,25] value=","
    prelude[5]: Whitespace[25,26] value=" "
    prelude[6]: Whitespace[41,42] value="\n"
    prelude[7]: Ident[42,43] value="a"
    prelude[8]: Colon[43,44] value=":"
    prelude[9]: Colon[44,45] value=":"
    prelude[10]: Ident[45,50] value="after"
    prelude[11]: Comma[50,51] value=","
    prelude[12]: Whitespace[51,52] value="\n"
    prelude[13]: Whitespace[67,68] value="\n"
    prelude[14]: Ident[68,69] value="a"
    prelude[15]: Colon[69,70] value=":"
    prelude[16]: Colon[70,71] value=":"
    prelude[17]: Ident[71,76] value="after"
    prelude[18]: Whitespace[76,77] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* a comment */
a::after, /* a comment */
a::after,
/* a comment */
a::after {
}

```

## prints {"mode":"copy"}: code

```
/* a comment */
a::after, /* a comment */
a::after,
/* a comment */
a::after
{}
```
