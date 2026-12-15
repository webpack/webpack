## tokenizes: tokens

```
colon[0,1] function[1,9|1,8] delim[9,10] ident[10,11] comma[11,12] whitespace[12,13] delim[13,14] ident[14,15] delim[15,16] ident[16,17] right-parenthesis[17,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[19,21]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,18] name="matches" name[1,8]
      value[0]: Delim[9,10] value="."
      value[1]: Ident[10,11] value="b"
      value[2]: Comma[11,12] value=","
      value[3]: Whitespace[12,13] value=" "
      value[4]: Delim[13,14] value="."
      value[5]: Ident[14,15] value="c"
      value[6]: Delim[15,16] value="."
      value[7]: Ident[16,17] value="d"
    prelude[2]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
:matches(.b, .c.d) {
}

```

## prints {"mode":"copy"}: code

```
:matches(.b, .c.d) {}
```
