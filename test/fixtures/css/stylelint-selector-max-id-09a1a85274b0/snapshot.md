## tokenizes: tokens

```
comment[0,15|2,13|0,2]/* whitespace[15,16] hash[16,20|17,20]# comma[20,21] whitespace[21,22] comment[22,37|24,35|22,24]/* whitespace[37,38] hash[38,42|39,42]# comma[42,43] whitespace[43,44] comment[44,59|46,57|44,46]/* whitespace[59,60] hash[60,64|61,64]# whitespace[64,65] left-curly-bracket[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[15,67]
  rules: QualifiedRule[16,67] block[65,67]
    prelude[0]: Hash[16,20] value="foo" id name[17,20]
    prelude[1]: Comma[20,21] value=","
    prelude[2]: Whitespace[21,22] value=" "
    prelude[3]: Whitespace[37,38] value="\n"
    prelude[4]: Hash[38,42] value="bar" id name[39,42]
    prelude[5]: Comma[42,43] value=","
    prelude[6]: Whitespace[43,44] value="\n"
    prelude[7]: Whitespace[59,60] value="\n"
    prelude[8]: Hash[60,64] value="foo" id name[61,64]
    prelude[9]: Whitespace[64,65] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* a comment */
#foo, /* a comment */
#bar,
/* a comment */
#foo {
}

```

## prints {"mode":"copy"}: code

```
/* a comment */
#foo, /* a comment */
#bar,
/* a comment */
#foo
{}
```
