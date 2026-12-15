## tokenizes: tokens

```
ident[0,1] whitespace[1,2] hash[2,6|3,6]# whitespace[6,7] delim[7,8] whitespace[8,9] left-square-bracket[9,10] ident[10,13] delim[13,14] string[14,19|15,18] right-square-bracket[19,20] comma[20,21] whitespace[21,22] delim[22,23] ident[23,26] whitespace[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[27,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Hash[2,6] value="foo" id name[3,6]
    prelude[3]: Whitespace[6,7] value=" "
    prelude[4]: Delim[7,8] value=">"
    prelude[5]: Whitespace[8,9] value=" "
    prelude[6]: SimpleBlock[9,20] value="["
      value[0]: Ident[10,13] value="foo"
      value[1]: Delim[13,14] value="="
      value[2]: String[14,19] value="bar" value[15,18]
    prelude[7]: Comma[20,21] value=","
    prelude[8]: Whitespace[21,22] value=" "
    prelude[9]: Delim[22,23] value="."
    prelude[10]: Ident[23,26] value="FOO"
    prelude[11]: Whitespace[26,27] value=" "
```

## prints {"mode":"beautify"}: code

```
a #foo > [foo="bar"],
.FOO {
}

```

## prints {"mode":"copy"}: code

```
a #foo > [foo='bar'], .FOO {}
```
