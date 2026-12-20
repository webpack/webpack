## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] function[3,11|3,10] delim[11,12] ident[12,13] right-parenthesis[13,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[15,17]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,14] name="matches" name[3,10]
      value[0]: Delim[11,12] value="."
      value[1]: Ident[12,13] value="b"
    prelude[4]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
.a:matches(.b) {
}

```

## prints {"mode":"copy"}: code

```
.a:matches(.b) {}
```
