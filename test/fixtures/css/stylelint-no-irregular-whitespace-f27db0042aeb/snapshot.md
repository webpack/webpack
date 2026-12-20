## tokenizes: tokens

```
comment[0,15|2,13|0,2]/* whitespace[15,16] ident[16,18] comma[18,19] whitespace[19,20] comment[20,35|22,33|20,22]/* whitespace[35,36] ident[36,39] whitespace[39,40] comment[40,55|42,53|40,42]/* whitespace[55,56] ident[56,57] whitespace[57,58] left-curly-bracket[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[15,60]
  rules: QualifiedRule[16,60] block[58,60]
    prelude[0]: Ident[16,18] value=" b"
    prelude[1]: Comma[18,19] value=","
    prelude[2]: Whitespace[19,20] value=" "
    prelude[3]: Whitespace[35,36] value="\n"
    prelude[4]: Ident[36,39] value="a b"
    prelude[5]: Whitespace[39,40] value="\n"
    prelude[6]: Whitespace[55,56] value="\n"
    prelude[7]: Ident[56,57] value=" "
    prelude[8]: Whitespace[57,58] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* a comment */
 b, /* a comment */
a b
/* a comment */
  {
}

```

## prints {"mode":"copy"}: code

```
/* a comment */
 b, /* a comment */
a b
/* a comment */
 
{}
```
