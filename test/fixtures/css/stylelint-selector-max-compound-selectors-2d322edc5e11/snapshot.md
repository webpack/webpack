## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] colon[3,4] function[4,8|4,7] ident[8,9] whitespace[9,10] ident[10,11] right-parenthesis[11,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[13,15]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,3] value="b"
    prelude[3]: Colon[3,4] value=":"
    prelude[4]: Function[4,12] name="not" name[4,7]
      value[0]: Ident[8,9] value="c"
      value[1]: Whitespace[9,10] value=" "
      value[2]: Ident[10,11] value="d"
    prelude[5]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
a b:not(c d) {
}

```

## prints {"mode":"copy"}: code

```
a b:not(c d) {}
```
