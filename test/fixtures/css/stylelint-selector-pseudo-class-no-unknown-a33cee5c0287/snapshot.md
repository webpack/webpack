## tokenizes: tokens

```
comment[0,15|2,13|0,2]/* whitespace[15,16] at-keyword[16,21|17,21] whitespace[21,22] colon[22,23] ident[23,30] comma[30,31] whitespace[31,32] comment[32,47|34,45|32,34]/* whitespace[47,48] at-keyword[48,53|49,53] whitespace[53,54] colon[54,55] ident[55,62] comma[62,63] whitespace[63,64] comment[64,79|66,77|64,66]/* whitespace[79,80] at-keyword[80,85|81,85] whitespace[85,86] colon[86,87] ident[87,94] whitespace[94,95] left-curly-bracket[95,96] right-curly-bracket[96,97] end=97
```

## parses: tree

```
Stylesheet[15,97]
  rules: AtRule[16,97] name="page" name[17,21] block[95,97]
    prelude[0]: Whitespace[21,22] value=" "
    prelude[1]: Colon[22,23] value=":"
    prelude[2]: Ident[23,30] value="unknown"
    prelude[3]: Comma[30,31] value=","
    prelude[4]: Whitespace[31,32] value=" "
    prelude[5]: Whitespace[47,48] value="\n"
    prelude[6]: AtKeyword[48,53] value="page" name[49,53]
    prelude[7]: Whitespace[53,54] value=" "
    prelude[8]: Colon[54,55] value=":"
    prelude[9]: Ident[55,62] value="unknown"
    prelude[10]: Comma[62,63] value=","
    prelude[11]: Whitespace[63,64] value="\n"
    prelude[12]: Whitespace[79,80] value="\n"
    prelude[13]: AtKeyword[80,85] value="page" name[81,85]
    prelude[14]: Whitespace[85,86] value=" "
    prelude[15]: Colon[86,87] value=":"
    prelude[16]: Ident[87,94] value="unknown"
    prelude[17]: Whitespace[94,95] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* a comment */
@page :unknown, /* a comment */ @page :unknown, /* a comment */ @page :unknown {
}

```

## prints {"mode":"minify"}: code

```
@page :unknown,@page :unknown,@page :unknown{}
```

## prints {"mode":"copy"}: code

```
/* a comment */
@page :unknown, /* a comment */
@page :unknown,
/* a comment */
@page :unknown
{}
```
