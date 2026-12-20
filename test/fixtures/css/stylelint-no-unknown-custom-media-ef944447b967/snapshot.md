## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,19] whitespace[19,20] left-parenthesis[20,21] ident[21,30] colon[30,31] whitespace[31,32] dimension[32,36|32,34|34,36]integer right-parenthesis[36,37] semicolon[37,38] whitespace[38,39] at-keyword[39,45|40,45] whitespace[45,46] ident[46,52] whitespace[52,53] ident[53,56] whitespace[56,57] left-parenthesis[57,58] ident[58,63] right-parenthesis[63,64] whitespace[64,65] left-curly-bracket[65,66] right-curly-bracket[66,67] semicolon[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules[0]: AtRule[0,37] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,19] value="--foo"
    prelude[2]: Whitespace[19,20] value=" "
    prelude[3]: SimpleBlock[20,37] value="("
      value[0]: Ident[21,30] value="max-width"
      value[1]: Colon[30,31] value=":"
      value[2]: Whitespace[31,32] value=" "
      value[3]: Dimension[32,36] name="em" value=30 integer name[34,36] value[32,34]
  rules[1]: AtRule[39,67] name="media" name[40,45] block[65,67]
    prelude[0]: Whitespace[45,46] value=" "
    prelude[1]: Ident[46,52] value="screen"
    prelude[2]: Whitespace[52,53] value=" "
    prelude[3]: Ident[53,56] value="and"
    prelude[4]: Whitespace[56,57] value=" "
    prelude[5]: SimpleBlock[57,64] value="("
      value: Ident[58,63] value="--bar"
    prelude[6]: Whitespace[64,65] value=" "
```

## parses: errors

```
error[68,68]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
@custom-media --foo (max-width: 30em);
@media screen and (--bar) {
}

```

## prints {"mode":"minify"}: code

```
@custom-media --foo (width<=30em);
```

## prints {"mode":"copy"}: code

```
@custom-media --foo (max-width: 30em); @media screen and (--bar) {};
```
