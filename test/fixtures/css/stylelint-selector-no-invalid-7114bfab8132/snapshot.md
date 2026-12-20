## tokenizes: tokens

```
delim[0,1] ident[1,4] colon[4,5] function[5,9|5,8] delim[9,10] ident[10,13] colon[13,14] function[14,18|14,17] delim[18,19] ident[19,22] right-parenthesis[22,23] right-parenthesis[23,24] whitespace[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[25,27]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Colon[4,5] value=":"
    prelude[3]: Function[5,24] name="has" name[5,8]
      value[0]: Delim[9,10] value="."
      value[1]: Ident[10,13] value="bar"
      value[2]: Colon[13,14] value=":"
      value[3]: Function[14,23] name="has" name[14,17]
        value[0]: Delim[18,19] value="."
        value[1]: Ident[19,22] value="baz"
    prelude[4]: Whitespace[24,25] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo:has(.bar:has(.baz)) {
}

```

## prints {"mode":"copy"}: code

```
.foo:has(.bar:has(.baz)) {}
```
