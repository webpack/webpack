## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] delim[5,6] ident[6,7] comma[7,8] whitespace[8,9] delim[9,10] ident[10,11] right-parenthesis[11,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[13,15]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,12] name="not" name[1,4]
      value[0]: Delim[5,6] value="."
      value[1]: Ident[6,7] value="b"
      value[2]: Comma[7,8] value=","
      value[3]: Whitespace[8,9] value=" "
      value[4]: Delim[9,10] value="."
      value[5]: Ident[10,11] value="c"
    prelude[2]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
:not(.b, .c) {
}

```

## prints {"mode":"copy"}: code

```
:not(.b, .c) {}
```
