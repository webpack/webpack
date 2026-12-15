## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] delim[4,5] ident[5,7] whitespace[7,8] delim[8,9] ident[9,11] right-parenthesis[11,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[13,15]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,12] name="is" name[1,3]
      value[0]: Delim[4,5] value="."
      value[1]: Ident[5,7] value="ab"
      value[2]: Whitespace[7,8] value=" "
      value[3]: Delim[8,9] value="."
      value[4]: Ident[9,11] value="ab"
    prelude[2]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
:is(.ab .ab) {
}

```

## prints {"mode":"copy"}: code

```
:is(.ab .ab) {}
```
