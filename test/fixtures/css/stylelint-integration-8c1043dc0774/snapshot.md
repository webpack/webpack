## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] delim[6,7] ident[7,8] comma[8,9] whitespace[9,10] delim[10,11] ident[11,12] right-parenthesis[12,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[14,16]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,13] name="not" name[2,5]
      value[0]: Delim[6,7] value="."
      value[1]: Ident[7,8] value="b"
      value[2]: Comma[8,9] value=","
      value[3]: Whitespace[9,10] value=" "
      value[4]: Delim[10,11] value="."
      value[5]: Ident[11,12] value="c"
    prelude[3]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
a:not(.b, .c) {
}

```

## prints {"mode":"copy"}: code

```
a:not(.b, .c) {}
```
