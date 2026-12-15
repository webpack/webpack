## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] delim[5,6] ident[6,9] comma[9,10] whitespace[10,11] delim[11,12] ident[12,15] comma[15,16] whitespace[16,17] delim[17,18] ident[18,21] right-parenthesis[21,22] whitespace[22,23] delim[23,24] ident[24,27] whitespace[27,28] left-curly-bracket[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[28,30]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,22] name="not" name[1,4]
      value[0]: Delim[5,6] value="."
      value[1]: Ident[6,9] value="bar"
      value[2]: Comma[9,10] value=","
      value[3]: Whitespace[10,11] value=" "
      value[4]: Delim[11,12] value="."
      value[5]: Ident[12,15] value="baz"
      value[6]: Comma[15,16] value=","
      value[7]: Whitespace[16,17] value=" "
      value[8]: Delim[17,18] value="."
      value[9]: Ident[18,21] value="foo"
    prelude[2]: Whitespace[22,23] value=" "
    prelude[3]: Delim[23,24] value="."
    prelude[4]: Ident[24,27] value="qux"
    prelude[5]: Whitespace[27,28] value=" "
```

## prints {"mode":"beautify"}: code

```
:not(.bar, .baz, .foo) .qux {
}

```

## prints {"mode":"copy"}: code

```
:not(.bar, .baz, .foo) .qux {}
```
