## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] ident[6,7] whitespace[7,8] delim[8,9] whitespace[9,10] ident[10,11] right-parenthesis[11,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[13,15]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,12] name="not" name[2,5]
      value[0]: Ident[6,7] value="b"
      value[1]: Whitespace[7,8] value=" "
      value[2]: Delim[8,9] value="~"
      value[3]: Whitespace[9,10] value=" "
      value[4]: Ident[10,11] value="c"
    prelude[3]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
a:not(b ~ c) {
}

```

## prints {"mode":"copy"}: code

```
a:not(b ~ c) {}
```
