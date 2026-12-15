## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] colon[13,14] whitespace[14,15] function[15,19|15,18] ident[19,24] right-parenthesis[24,25] right-parenthesis[25,26] comma[26,27] whitespace[27,28] left-parenthesis[28,29] ident[29,38] colon[38,39] whitespace[39,40] percentage[40,43|40,42]integer right-parenthesis[43,44] whitespace[44,45] left-curly-bracket[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: AtRule[0,47] name="media" name[1,6] block[45,47]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,26] value="("
      value[0]: Ident[8,13] value="color"
      value[1]: Colon[13,14] value=":"
      value[2]: Whitespace[14,15] value=" "
      value[3]: Function[15,25] name="foo" name[15,18]
        value: Ident[19,24] value="--bar"
    prelude[2]: Comma[26,27] value=","
    prelude[3]: Whitespace[27,28] value=" "
    prelude[4]: SimpleBlock[28,44] value="("
      value[0]: Ident[29,38] value="min-width"
      value[1]: Colon[38,39] value=":"
      value[2]: Whitespace[39,40] value=" "
      value[3]: Percentage[40,43] value=50 integer value[40,42]
    prelude[5]: Whitespace[44,45] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (color: foo(--bar)), (min-width: 50%) {
}

```

## prints {"mode":"copy"}: code

```
@media (color: foo(--bar)), (min-width: 50%) {}
```
