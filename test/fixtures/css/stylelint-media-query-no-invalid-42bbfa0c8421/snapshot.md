## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] left-parenthesis[8,9] ident[9,14] colon[14,15] whitespace[15,16] function[16,20|16,19] ident[20,25] right-parenthesis[25,26] right-parenthesis[26,27] whitespace[27,28] ident[28,31] whitespace[31,32] left-parenthesis[32,33] ident[33,42] colon[42,43] whitespace[43,44] percentage[44,47|44,46]integer right-parenthesis[47,48] right-parenthesis[48,49] whitespace[49,50] left-curly-bracket[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: AtRule[0,52] name="media" name[1,6] block[50,52]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,49] value="("
      value[0]: SimpleBlock[8,27] value="("
        value[0]: Ident[9,14] value="color"
        value[1]: Colon[14,15] value=":"
        value[2]: Whitespace[15,16] value=" "
        value[3]: Function[16,26] name="foo" name[16,19]
          value: Ident[20,25] value="--bar"
      value[1]: Whitespace[27,28] value=" "
      value[2]: Ident[28,31] value="and"
      value[3]: Whitespace[31,32] value=" "
      value[4]: SimpleBlock[32,48] value="("
        value[0]: Ident[33,42] value="min-width"
        value[1]: Colon[42,43] value=":"
        value[2]: Whitespace[43,44] value=" "
        value[3]: Percentage[44,47] value=50 integer value[44,46]
    prelude[2]: Whitespace[49,50] value=" "
```

## prints {"mode":"beautify"}: code

```
@media ((color: foo(--bar)) and (min-width: 50%)) {
}

```

## prints {"mode":"copy"}: code

```
@media ((color: foo(--bar)) and (min-width: 50%)) {}
```
