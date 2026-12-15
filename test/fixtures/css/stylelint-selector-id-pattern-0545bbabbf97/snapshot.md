## tokenizes: tokens

```
comment[0,15|2,13|0,2]/* whitespace[15,16] ident[16,17] whitespace[17,18] hash[18,22|19,22]# comma[22,23] whitespace[23,24] comment[24,39|26,37|24,26]/* whitespace[39,40] ident[40,41] whitespace[41,42] hash[42,46|43,46]# comma[46,47] whitespace[47,48] comment[48,63|50,61|48,50]/* whitespace[63,64] ident[64,65] whitespace[65,66] hash[66,70|67,70]# whitespace[70,71] left-curly-bracket[71,72] right-curly-bracket[72,73] end=73
```

## parses: tree

```
Stylesheet[15,73]
  rules: QualifiedRule[16,73] block[71,73]
    prelude[0]: Ident[16,17] value="a"
    prelude[1]: Whitespace[17,18] value=" "
    prelude[2]: Hash[18,22] value="foo" id name[19,22]
    prelude[3]: Comma[22,23] value=","
    prelude[4]: Whitespace[23,24] value=" "
    prelude[5]: Whitespace[39,40] value="\n"
    prelude[6]: Ident[40,41] value="a"
    prelude[7]: Whitespace[41,42] value=" "
    prelude[8]: Hash[42,46] value="bar" id name[43,46]
    prelude[9]: Comma[46,47] value=","
    prelude[10]: Whitespace[47,48] value="\n"
    prelude[11]: Whitespace[63,64] value="\n"
    prelude[12]: Ident[64,65] value="a"
    prelude[13]: Whitespace[65,66] value=" "
    prelude[14]: Hash[66,70] value="foo" id name[67,70]
    prelude[15]: Whitespace[70,71] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* a comment */
a #foo, /* a comment */
a #bar,
/* a comment */
  a
  #foo {
}

```

## prints {"mode":"copy"}: code

```
/* a comment */
a #foo, /* a comment */
a #bar,
/* a comment */
a #foo
{}
```
