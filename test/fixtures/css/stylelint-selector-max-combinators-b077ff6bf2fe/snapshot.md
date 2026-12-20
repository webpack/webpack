## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,7] whitespace[7,8] ident[8,11] whitespace[11,12] ident[12,16] colon[16,17] function[17,21|17,20] ident[21,24] right-parenthesis[24,25] whitespace[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[26,28]
    prelude[0]: Ident[0,3] value="foo"
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Ident[4,7] value="bar"
    prelude[3]: Whitespace[7,8] value=" "
    prelude[4]: Ident[8,11] value="baz"
    prelude[5]: Whitespace[11,12] value=" "
    prelude[6]: Ident[12,16] value="quux"
    prelude[7]: Colon[16,17] value=":"
    prelude[8]: Function[17,25] name="not" name[17,20]
      value: Ident[21,24] value="bat"
    prelude[9]: Whitespace[25,26] value=" "
```

## prints {"mode":"beautify"}: code

```
foo bar baz quux:not(bat) {
}

```

## prints {"mode":"copy"}: code

```
foo bar baz quux:not(bat) {}
```
