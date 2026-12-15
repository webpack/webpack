## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] function[3,11|3,10] delim[11,12] ident[12,13] comma[13,14] whitespace[14,15] delim[15,16] ident[16,17] right-parenthesis[17,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[19,21]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,18] name="matches" name[3,10]
      value[0]: Delim[11,12] value="."
      value[1]: Ident[12,13] value="b"
      value[2]: Comma[13,14] value=","
      value[3]: Whitespace[14,15] value=" "
      value[4]: Delim[15,16] value="."
      value[5]: Ident[16,17] value="c"
    prelude[4]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
.a:matches(.b, .c) {
}

```

## prints {"mode":"copy"}: code

```
.a:matches(.b, .c) {}
```
