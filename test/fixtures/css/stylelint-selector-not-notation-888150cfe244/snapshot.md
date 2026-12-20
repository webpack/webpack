## tokenizes: tokens

```
comment[0,15|2,13|0,2]/* whitespace[15,16] colon[16,17] function[17,21|17,20] ident[21,22] comma[22,23] whitespace[23,24] ident[24,27] right-parenthesis[27,28] comma[28,29] whitespace[29,30] comment[30,45|32,43|30,32]/* whitespace[45,46] colon[46,47] function[47,51|47,50] ident[51,52] comma[52,53] whitespace[53,54] ident[54,57] right-parenthesis[57,58] comma[58,59] whitespace[59,60] comment[60,75|62,73|60,62]/* whitespace[75,76] colon[76,77] function[77,81|77,80] ident[81,82] comma[82,83] whitespace[83,84] ident[84,87] right-parenthesis[87,88] whitespace[88,89] left-curly-bracket[89,90] right-curly-bracket[90,91] end=91
```

## parses: tree

```
Stylesheet[15,91]
  rules: QualifiedRule[16,91] block[89,91]
    prelude[0]: Colon[16,17] value=":"
    prelude[1]: Function[17,28] name="not" name[17,20]
      value[0]: Ident[21,22] value="a"
      value[1]: Comma[22,23] value=","
      value[2]: Whitespace[23,24] value=" "
      value[3]: Ident[24,27] value="div"
    prelude[2]: Comma[28,29] value=","
    prelude[3]: Whitespace[29,30] value=" "
    prelude[4]: Whitespace[45,46] value="\n"
    prelude[5]: Colon[46,47] value=":"
    prelude[6]: Function[47,58] name="not" name[47,50]
      value[0]: Ident[51,52] value="a"
      value[1]: Comma[52,53] value=","
      value[2]: Whitespace[53,54] value=" "
      value[3]: Ident[54,57] value="div"
    prelude[7]: Comma[58,59] value=","
    prelude[8]: Whitespace[59,60] value="\n"
    prelude[9]: Whitespace[75,76] value="\n"
    prelude[10]: Colon[76,77] value=":"
    prelude[11]: Function[77,88] name="not" name[77,80]
      value[0]: Ident[81,82] value="a"
      value[1]: Comma[82,83] value=","
      value[2]: Whitespace[83,84] value=" "
      value[3]: Ident[84,87] value="div"
    prelude[12]: Whitespace[88,89] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* a comment */
:not(a, div), /* a comment */
:not(a, div),
/* a comment */
:not(a, div) {
}

```

## prints {"mode":"copy"}: code

```
/* a comment */
:not(a, div), /* a comment */
:not(a, div),
/* a comment */
:not(a, div)
{}
```
