## tokenizes: tokens

```
comment[0,15|2,13|0,2]/* whitespace[15,16] ident[16,17] colon[17,18] ident[18,29] comma[29,30] whitespace[30,31] comment[31,46|33,44|31,33]/* whitespace[46,47] ident[47,48] colon[48,49] ident[49,60] comma[60,61] whitespace[61,62] comment[62,77|64,75|62,64]/* whitespace[77,78] ident[78,79] colon[79,80] ident[80,91] whitespace[91,92] left-curly-bracket[92,93] right-curly-bracket[93,94] end=94
```

## parses: tree

```
Stylesheet[15,94]
  rules: QualifiedRule[16,94] block[92,94]
    prelude[0]: Ident[16,17] value="a"
    prelude[1]: Colon[17,18] value=":"
    prelude[2]: Ident[18,29] value="first-child"
    prelude[3]: Comma[29,30] value=","
    prelude[4]: Whitespace[30,31] value=" "
    prelude[5]: Whitespace[46,47] value="\n"
    prelude[6]: Ident[47,48] value="a"
    prelude[7]: Colon[48,49] value=":"
    prelude[8]: Ident[49,60] value="first-child"
    prelude[9]: Comma[60,61] value=","
    prelude[10]: Whitespace[61,62] value="\n"
    prelude[11]: Whitespace[77,78] value="\n"
    prelude[12]: Ident[78,79] value="a"
    prelude[13]: Colon[79,80] value=":"
    prelude[14]: Ident[80,91] value="first-child"
    prelude[15]: Whitespace[91,92] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* a comment */
a:first-child, /* a comment */
a:first-child,
/* a comment */
a:first-child {
}

```

## prints {"mode":"copy"}: code

```
/* a comment */
a:first-child, /* a comment */
a:first-child,
/* a comment */
a:first-child
{}
```
