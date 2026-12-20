## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,19] whitespace[19,20] left-parenthesis[20,21] ident[21,30] colon[30,31] whitespace[31,32] dimension[32,36|32,34|34,36]integer right-parenthesis[36,37] semicolon[37,38] whitespace[38,39] at-keyword[39,45|40,45] whitespace[45,46] left-parenthesis[46,47] ident[47,52] right-parenthesis[52,53] whitespace[53,54] left-curly-bracket[54,55] right-curly-bracket[55,56] semicolon[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules[0]: AtRule[0,37] name="CUSTOM-MEDIA" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,19] value="--foo"
    prelude[2]: Whitespace[19,20] value=" "
    prelude[3]: SimpleBlock[20,37] value="("
      value[0]: Ident[21,30] value="max-width"
      value[1]: Colon[30,31] value=":"
      value[2]: Whitespace[31,32] value=" "
      value[3]: Dimension[32,36] name="em" value=30 integer name[34,36] value[32,34]
  rules[1]: AtRule[39,56] name="media" name[40,45] block[54,56]
    prelude[0]: Whitespace[45,46] value=" "
    prelude[1]: SimpleBlock[46,53] value="("
      value: Ident[47,52] value="--foo"
    prelude[2]: Whitespace[53,54] value=" "
```

## parses: errors

```
error[57,57]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
@custom-media --foo (max-width: 30em);
@media (--foo) {
}

```

## prints {"mode":"minify"}: code

```
@custom-media --foo (width<=30em);
```

## prints {"mode":"copy"}: code

```
@CUSTOM-MEDIA --foo (max-width: 30em); @media (--foo) {};
```
