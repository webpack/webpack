## tokenizes: tokens

```
comment[0,15|2,13|0,2]/* whitespace[15,16] ident[16,17] colon[17,18] colon[18,19] ident[19,25] comma[25,26] whitespace[26,27] comment[27,42|29,40|27,29]/* whitespace[42,43] ident[43,44] colon[44,45] colon[45,46] ident[46,52] comma[52,53] whitespace[53,54] comment[54,69|56,67|54,56]/* whitespace[69,70] ident[70,71] colon[71,72] colon[72,73] ident[73,79] whitespace[79,80] left-curly-bracket[80,81] whitespace[81,82] right-curly-bracket[82,83] end=83
```

## parses: tree

```
Stylesheet[15,83]
  rules: QualifiedRule[16,83] block[80,83]
    prelude[0]: Ident[16,17] value="a"
    prelude[1]: Colon[17,18] value=":"
    prelude[2]: Colon[18,19] value=":"
    prelude[3]: Ident[19,25] value="pseudo"
    prelude[4]: Comma[25,26] value=","
    prelude[5]: Whitespace[26,27] value=" "
    prelude[6]: Whitespace[42,43] value="\n"
    prelude[7]: Ident[43,44] value="a"
    prelude[8]: Colon[44,45] value=":"
    prelude[9]: Colon[45,46] value=":"
    prelude[10]: Ident[46,52] value="pseudo"
    prelude[11]: Comma[52,53] value=","
    prelude[12]: Whitespace[53,54] value="\n"
    prelude[13]: Whitespace[69,70] value="\n"
    prelude[14]: Ident[70,71] value="a"
    prelude[15]: Colon[71,72] value=":"
    prelude[16]: Colon[72,73] value=":"
    prelude[17]: Ident[73,79] value="pseudo"
    prelude[18]: Whitespace[79,80] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* a comment */
a::pseudo, /* a comment */
a::pseudo,
/* a comment */
a::pseudo {
}

```

## prints {"mode":"copy"}: code

```
/* a comment */
a::pseudo, /* a comment */
a::pseudo,
/* a comment */
a::pseudo
{ }
```
