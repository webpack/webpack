## tokenizes: tokens

```
comment[0,15|2,13|0,2]/* whitespace[15,16] colon[16,17] ident[17,24] comma[24,25] whitespace[25,26] comment[26,41|28,39|26,28]/* whitespace[41,42] colon[42,43] ident[43,50] comma[50,51] whitespace[51,52] comment[52,67|54,65|52,54]/* whitespace[67,68] colon[68,69] ident[69,76] whitespace[76,77] left-curly-bracket[77,78] right-curly-bracket[78,79] end=79
```

## parses: tree

```
Stylesheet[15,79]
  rules: QualifiedRule[16,79] block[77,79]
    prelude[0]: Colon[16,17] value=":"
    prelude[1]: Ident[17,24] value="unknown"
    prelude[2]: Comma[24,25] value=","
    prelude[3]: Whitespace[25,26] value=" "
    prelude[4]: Whitespace[41,42] value="\n"
    prelude[5]: Colon[42,43] value=":"
    prelude[6]: Ident[43,50] value="unknown"
    prelude[7]: Comma[50,51] value=","
    prelude[8]: Whitespace[51,52] value="\n"
    prelude[9]: Whitespace[67,68] value="\n"
    prelude[10]: Colon[68,69] value=":"
    prelude[11]: Ident[69,76] value="unknown"
    prelude[12]: Whitespace[76,77] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* a comment */
:unknown, /* a comment */
:unknown,
/* a comment */
:unknown {
}

```

## prints {"mode":"copy"}: code

```
/* a comment */
:unknown, /* a comment */
:unknown,
/* a comment */
:unknown
{}
```
