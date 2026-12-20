## tokenizes: tokens

```
whitespace[0,1] left-square-bracket[1,2] ident[2,6] delim[6,7] string[7,13|8,12] right-square-bracket[13,14] hash[14,17|15,17]# delim[17,18] ident[18,27] whitespace[27,28] ident[28,29] whitespace[29,30] left-curly-bracket[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[1,32] block[30,32]
    prelude[0]: SimpleBlock[1,14] value="["
      value[0]: Ident[2,6] value="type"
      value[1]: Delim[6,7] value="="
      value[2]: String[7,13] value="text" value[8,12]
    prelude[1]: Hash[14,17] value="id" id name[15,17]
    prelude[2]: Delim[17,18] value="."
    prelude[3]: Ident[18,27] value="classname"
    prelude[4]: Whitespace[27,28] value=" "
    prelude[5]: Ident[28,29] value="l"
    prelude[6]: Whitespace[29,30] value=" "
```

## prints {"mode":"beautify"}: code

```
[type="text"]#id.classname l {
}

```

## prints {"mode":"copy"}: code

```
 [type="text"]#id.classname l {}
```
