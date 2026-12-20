## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,18] whitespace[18,19] left-parenthesis[19,20] ident[20,31] whitespace[31,32] delim[32,33] whitespace[33,34] dimension[34,38|34,36|36,38]integer right-parenthesis[38,39] whitespace[39,40] ident[40,43] whitespace[43,44] ident[44,51] whitespace[51,52] function[52,58|52,57] ident[58,65] colon[65,66] whitespace[66,67] ident[67,71] right-parenthesis[71,72] whitespace[72,73] left-curly-bracket[73,74] right-curly-bracket[74,75] end=75
```

## parses: tree

```
Stylesheet[0,75]
  rules: AtRule[0,75] name="container" name[1,10] block[73,75]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,18] value="foo-bar"
    prelude[2]: Whitespace[18,19] value=" "
    prelude[3]: SimpleBlock[19,39] value="("
      value[0]: Ident[20,31] value="inline-size"
      value[1]: Whitespace[31,32] value=" "
      value[2]: Delim[32,33] value=">"
      value[3]: Whitespace[33,34] value=" "
      value[4]: Dimension[34,38] name="em" value=30 integer name[36,38] value[34,36]
    prelude[4]: Whitespace[39,40] value=" "
    prelude[5]: Ident[40,43] value="and"
    prelude[6]: Whitespace[43,44] value=" "
    prelude[7]: Ident[44,51] value="foo-baz"
    prelude[8]: Whitespace[51,52] value=" "
    prelude[9]: Function[52,72] name="style" name[52,57]
      value[0]: Ident[58,65] value="--large"
      value[1]: Colon[65,66] value=":"
      value[2]: Whitespace[66,67] value=" "
      value[3]: Ident[67,71] value="true"
    prelude[10]: Whitespace[72,73] value=" "
```

## prints {"mode":"beautify"}: code

```
@container foo-bar (inline-size > 30em) and foo-baz style(--large: true) {
}

```

## prints {"mode":"copy"}: code

```
@container foo-bar (inline-size > 30em) and foo-baz style(--large: true) {}
```
