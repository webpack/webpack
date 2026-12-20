## tokenizes: tokens

```
comment[0,15|2,13|0,2]/* whitespace[15,16] ident[16,19] hash[19,25|20,25]# comma[25,26] whitespace[26,27] comment[27,42|29,40|27,29]/* whitespace[42,43] ident[43,46] hash[46,52|47,52]# comma[52,53] whitespace[53,54] comment[54,69|56,67|54,56]/* whitespace[69,70] ident[70,73] hash[73,79|74,79]# whitespace[79,80] left-curly-bracket[80,81] right-curly-bracket[81,82] end=82
```

## parses: tree

```
Stylesheet[15,82]
  rules: QualifiedRule[16,82] block[80,82]
    prelude[0]: Ident[16,19] value="div"
    prelude[1]: Hash[19,25] value="thing" id name[20,25]
    prelude[2]: Comma[25,26] value=","
    prelude[3]: Whitespace[26,27] value=" "
    prelude[4]: Whitespace[42,43] value="\n"
    prelude[5]: Ident[43,46] value="div"
    prelude[6]: Hash[46,52] value="thing" id name[47,52]
    prelude[7]: Comma[52,53] value=","
    prelude[8]: Whitespace[53,54] value="\n"
    prelude[9]: Whitespace[69,70] value="\n"
    prelude[10]: Ident[70,73] value="div"
    prelude[11]: Hash[73,79] value="thing" id name[74,79]
    prelude[12]: Whitespace[79,80] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* a comment */
div#thing, /* a comment */
div#thing,
/* a comment */
div#thing {
}

```

## prints {"mode":"copy"}: code

```
/* a comment */
div#thing, /* a comment */
div#thing,
/* a comment */
div#thing
{}
```
