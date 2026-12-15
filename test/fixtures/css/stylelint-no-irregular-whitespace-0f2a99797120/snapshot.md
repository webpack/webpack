## tokenizes: tokens

```
comment[0,15|2,13|0,2]/* whitespace[15,16] ident[16,17] at-keyword[17,23|18,23] whitespace[23,24] comment[24,39|26,37|24,26]/* whitespace[39,40] ident[40,41] whitespace[41,42] comment[42,57|44,55|42,44]/* whitespace[57,58] ident[58,69] whitespace[69,70] left-curly-bracket[70,71] right-curly-bracket[71,72] end=72
```

## parses: tree

```
Stylesheet[15,72]
  rules: QualifiedRule[16,72] block[70,72]
    prelude[0]: Ident[16,17] value=" "
    prelude[1]: AtKeyword[17,23] value="media" name[18,23]
    prelude[2]: Whitespace[23,24] value="\n"
    prelude[3]: Whitespace[39,40] value="\n"
    prelude[4]: Ident[40,41] value=" "
    prelude[5]: Whitespace[41,42] value=" "
    prelude[6]: Whitespace[57,58] value="\n"
    prelude[7]: Ident[58,69] value="only screen"
    prelude[8]: Whitespace[69,70] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* a comment */
 @media
/* a comment */
  /* a comment */
only screen {
}

```

## prints {"mode":"copy"}: code

```
/* a comment */
 @media
/* a comment */
  /* a comment */
only screen
{}
```
