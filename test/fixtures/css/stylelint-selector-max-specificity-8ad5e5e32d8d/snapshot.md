## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] delim[5,6] ident[6,7] comma[7,8] whitespace[8,9] delim[9,10] ident[10,11] delim[11,12] ident[12,13] right-parenthesis[13,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[15,17]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,14] name="not" name[1,4]
      value[0]: Delim[5,6] value="."
      value[1]: Ident[6,7] value="b"
      value[2]: Comma[7,8] value=","
      value[3]: Whitespace[8,9] value=" "
      value[4]: Delim[9,10] value="."
      value[5]: Ident[10,11] value="c"
      value[6]: Delim[11,12] value="."
      value[7]: Ident[12,13] value="d"
    prelude[2]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
:not(.b, .c.d) {
}

```

## prints {"mode":"copy"}: code

```
:not(.b, .c.d) {}
```
