## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] function[3,7|3,6] delim[7,8] ident[8,9] comma[9,10] whitespace[10,11] delim[11,12] ident[12,13] right-parenthesis[13,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[15,17]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,14] name="not" name[3,6]
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,9] value="b"
      value[2]: Comma[9,10] value=","
      value[3]: Whitespace[10,11] value=" "
      value[4]: Delim[11,12] value="."
      value[5]: Ident[12,13] value="c"
    prelude[4]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
.a:not(.b, .c) {
}

```

## prints {"mode":"copy"}: code

```
.a:not(.b, .c) {}
```
