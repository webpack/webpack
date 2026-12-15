## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,18] whitespace[18,19] function[19,32|19,31] ident[32,37] colon[37,38] whitespace[38,39] ident[39,42] right-parenthesis[42,43] whitespace[43,44] left-curly-bracket[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: AtRule[0,46] name="container" name[1,10] block[44,46]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,18] value="foo-bar"
    prelude[2]: Whitespace[18,19] value=" "
    prelude[3]: Function[19,43] name="scroll-state" name[19,31]
      value[0]: Ident[32,37] value="stuck"
      value[1]: Colon[37,38] value=":"
      value[2]: Whitespace[38,39] value=" "
      value[3]: Ident[39,42] value="top"
    prelude[4]: Whitespace[43,44] value=" "
```

## prints {"mode":"beautify"}: code

```
@container foo-bar scroll-state(stuck: top) {
}

```

## prints {"mode":"copy"}: code

```
@container foo-bar scroll-state(stuck: top) {}
```
