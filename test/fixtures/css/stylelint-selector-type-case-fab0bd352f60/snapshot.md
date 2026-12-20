## tokenizes: tokens

```
comment[0,15|2,13|0,2]/* whitespace[15,16] ident[16,17] comma[17,18] whitespace[18,19] comment[19,34|21,32|19,21]/* whitespace[34,35] ident[35,36] comma[36,37] whitespace[37,38] comment[38,53|40,51|38,40]/* whitespace[53,54] ident[54,55] whitespace[55,56] left-curly-bracket[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[15,58]
  rules: QualifiedRule[16,58] block[56,58]
    prelude[0]: Ident[16,17] value="A"
    prelude[1]: Comma[17,18] value=","
    prelude[2]: Whitespace[18,19] value=" "
    prelude[3]: Whitespace[34,35] value="\n"
    prelude[4]: Ident[35,36] value="A"
    prelude[5]: Comma[36,37] value=","
    prelude[6]: Whitespace[37,38] value="\n"
    prelude[7]: Whitespace[53,54] value="\n"
    prelude[8]: Ident[54,55] value="A"
    prelude[9]: Whitespace[55,56] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* a comment */
A, /* a comment */
A,
/* a comment */
A {
}

```

## prints {"mode":"copy"}: code

```
/* a comment */
A, /* a comment */
A,
/* a comment */
A
{}
```
