## tokenizes: tokens

```
colon[0,1] function[1,9|1,8] delim[9,10] ident[10,11] right-parenthesis[11,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[13,15]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,12] name="matches" name[1,8]
      value[0]: Delim[9,10] value="."
      value[1]: Ident[10,11] value="b"
    prelude[2]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
:matches(.b) {
}

```

## prints {"mode":"copy"}: code

```
:matches(.b) {}
```
