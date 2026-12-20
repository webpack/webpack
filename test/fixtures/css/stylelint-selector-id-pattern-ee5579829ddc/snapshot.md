## tokenizes: tokens

```
ident[0,1] whitespace[1,2] delim[2,3] ident[3,6] whitespace[6,7] delim[7,8] whitespace[8,9] left-square-bracket[9,10] ident[10,13] delim[13,14] string[14,19|15,18] right-square-bracket[19,20] comma[20,21] whitespace[21,22] hash[22,26|23,26]# whitespace[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[27,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Delim[2,3] value="."
    prelude[3]: Ident[3,6] value="foo"
    prelude[4]: Whitespace[6,7] value=" "
    prelude[5]: Delim[7,8] value=">"
    prelude[6]: Whitespace[8,9] value=" "
    prelude[7]: SimpleBlock[9,20] value="["
      value[0]: Ident[10,13] value="foo"
      value[1]: Delim[13,14] value="="
      value[2]: String[14,19] value="bar" value[15,18]
    prelude[8]: Comma[20,21] value=","
    prelude[9]: Whitespace[21,22] value=" "
    prelude[10]: Hash[22,26] value="FOO" id name[23,26]
    prelude[11]: Whitespace[26,27] value=" "
```

## prints {"mode":"beautify"}: code

```
a .foo > [foo="bar"],
#FOO {
}

```

## prints {"mode":"copy"}: code

```
a .foo > [foo='bar'], #FOO {}
```
