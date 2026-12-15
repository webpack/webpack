## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] delim[5,6] ident[6,9] comma[9,10] whitespace[10,11] delim[11,12] ident[12,15] right-parenthesis[15,16] whitespace[16,17] delim[17,18] ident[18,21] whitespace[21,22] colon[22,23] function[23,27|23,26] delim[27,28] ident[28,31] right-parenthesis[31,32] whitespace[32,33] left-curly-bracket[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[33,35]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,16] name="not" name[1,4]
      value[0]: Delim[5,6] value="."
      value[1]: Ident[6,9] value="bar"
      value[2]: Comma[9,10] value=","
      value[3]: Whitespace[10,11] value=" "
      value[4]: Delim[11,12] value="."
      value[5]: Ident[12,15] value="baz"
    prelude[2]: Whitespace[16,17] value=" "
    prelude[3]: Delim[17,18] value="."
    prelude[4]: Ident[18,21] value="qux"
    prelude[5]: Whitespace[21,22] value=" "
    prelude[6]: Colon[22,23] value=":"
    prelude[7]: Function[23,32] name="not" name[23,26]
      value[0]: Delim[27,28] value="."
      value[1]: Ident[28,31] value="foo"
    prelude[8]: Whitespace[32,33] value=" "
```

## prints {"mode":"beautify"}: code

```
:not(.bar, .baz) .qux :not(.foo) {
}

```

## prints {"mode":"copy"}: code

```
:not(.bar, .baz) .qux :not(.foo) {}
```
