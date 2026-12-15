## tokenizes: tokens

```
comment[0,15|2,13|0,2]/* whitespace[15,16] left-square-bracket[16,17] ident[17,20] right-square-bracket[20,21] comma[21,22] whitespace[22,23] comment[23,38|25,36|23,25]/* whitespace[38,39] left-square-bracket[39,40] ident[40,43] right-square-bracket[43,44] comma[44,45] whitespace[45,46] comment[46,61|48,59|46,48]/* whitespace[61,62] left-square-bracket[62,63] ident[63,66] right-square-bracket[66,67] whitespace[67,68] left-curly-bracket[68,69] right-curly-bracket[69,70] end=70
```

## parses: tree

```
Stylesheet[15,70]
  rules: QualifiedRule[16,70] block[68,70]
    prelude[0]: SimpleBlock[16,21] value="["
      value: Ident[17,20] value="foo"
    prelude[1]: Comma[21,22] value=","
    prelude[2]: Whitespace[22,23] value=" "
    prelude[3]: Whitespace[38,39] value="\n"
    prelude[4]: SimpleBlock[39,44] value="["
      value: Ident[40,43] value="bar"
    prelude[5]: Comma[44,45] value=","
    prelude[6]: Whitespace[45,46] value="\n"
    prelude[7]: Whitespace[61,62] value="\n"
    prelude[8]: SimpleBlock[62,67] value="["
      value: Ident[63,66] value="foo"
    prelude[9]: Whitespace[67,68] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* a comment */
[foo], /* a comment */
[bar],
/* a comment */
[foo] {
}

```

## prints {"mode":"copy"}: code

```
/* a comment */
[foo], /* a comment */
[bar],
/* a comment */
[foo]
{}
```
