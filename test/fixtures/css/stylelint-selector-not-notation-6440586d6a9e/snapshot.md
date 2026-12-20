## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] delim[5,6] ident[6,9] right-parenthesis[9,10] whitespace[10,11] delim[11,12] ident[12,15] whitespace[15,16] colon[16,17] function[17,21|17,20] delim[21,22] ident[22,25] comma[25,26] whitespace[26,27] delim[27,28] ident[28,31] right-parenthesis[31,32] whitespace[32,33] left-curly-bracket[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[33,35]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,10] name="not" name[1,4]
      value[0]: Delim[5,6] value="."
      value[1]: Ident[6,9] value="foo"
    prelude[2]: Whitespace[10,11] value=" "
    prelude[3]: Delim[11,12] value="."
    prelude[4]: Ident[12,15] value="qux"
    prelude[5]: Whitespace[15,16] value=" "
    prelude[6]: Colon[16,17] value=":"
    prelude[7]: Function[17,32] name="not" name[17,20]
      value[0]: Delim[21,22] value="."
      value[1]: Ident[22,25] value="bar"
      value[2]: Comma[25,26] value=","
      value[3]: Whitespace[26,27] value=" "
      value[4]: Delim[27,28] value="."
      value[5]: Ident[28,31] value="baz"
    prelude[8]: Whitespace[32,33] value=" "
```

## prints {"mode":"beautify"}: code

```
:not(.foo) .qux :not(.bar, .baz) {
}

```

## prints {"mode":"copy"}: code

```
:not(.foo) .qux :not(.bar, .baz) {}
```
