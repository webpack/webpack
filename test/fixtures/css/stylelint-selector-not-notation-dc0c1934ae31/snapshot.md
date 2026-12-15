## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] ident[5,6] right-parenthesis[6,7] delim[7,8] ident[8,11] colon[11,12] function[12,16|12,15] colon[16,17] ident[17,22] right-parenthesis[22,23] whitespace[23,24] left-curly-bracket[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[24,26]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,7] name="not" name[1,4]
      value: Ident[5,6] value="a"
    prelude[2]: Delim[7,8] value="."
    prelude[3]: Ident[8,11] value="foo"
    prelude[4]: Colon[11,12] value=":"
    prelude[5]: Function[12,23] name="not" name[12,15]
      value[0]: Colon[16,17] value=":"
      value[1]: Ident[17,22] value="empty"
    prelude[6]: Whitespace[23,24] value=" "
```

## prints {"mode":"beautify"}: code

```
:not(a).foo:not(:empty) {
}

```

## prints {"mode":"copy"}: code

```
:not(a).foo:not(:empty) {}
```
