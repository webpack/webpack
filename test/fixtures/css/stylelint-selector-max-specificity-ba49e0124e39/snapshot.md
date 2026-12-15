## tokenizes: tokens

```
colon[0,1] function[1,9|1,8] delim[9,10] ident[10,11] comma[11,12] whitespace[12,13] delim[13,14] ident[14,15] right-parenthesis[15,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[17,19]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,16] name="matches" name[1,8]
      value[0]: Delim[9,10] value="."
      value[1]: Ident[10,11] value="b"
      value[2]: Comma[11,12] value=","
      value[3]: Whitespace[12,13] value=" "
      value[4]: Delim[13,14] value="."
      value[5]: Ident[14,15] value="c"
    prelude[2]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
:matches(.b, .c) {
}

```

## prints {"mode":"copy"}: code

```
:matches(.b, .c) {}
```
