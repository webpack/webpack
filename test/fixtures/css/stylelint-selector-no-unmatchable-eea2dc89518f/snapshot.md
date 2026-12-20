## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] colon[5,6] function[6,9|6,8] colon[9,10] colon[10,11] ident[11,16] right-parenthesis[16,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[2,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,20] block[18,20]
      prelude[0]: Delim[4,5] value="&"
      prelude[1]: Colon[5,6] value=":"
      prelude[2]: Function[6,17] name="is" name[6,8]
        value[0]: Colon[9,10] value=":"
        value[1]: Colon[10,11] value=":"
        value[2]: Ident[11,16] value="after"
      prelude[3]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  &:is(::after) {
  }
}

```

## prints {"mode":"copy"}: code

```
a { &:is(::after) {} }
```
