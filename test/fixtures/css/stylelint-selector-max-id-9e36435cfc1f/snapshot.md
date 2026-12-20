## tokenizes: tokens

```
hash[0,4|1,4]# whitespace[4,5] left-square-bracket[5,6] ident[6,10] delim[10,11] delim[11,12] ident[12,14] right-square-bracket[14,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[16,18]
    prelude[0]: Hash[0,4] value="foo" id name[1,4]
    prelude[1]: Whitespace[4,5] value=" "
    prelude[2]: SimpleBlock[5,15] value="["
      value[0]: Ident[6,10] value="lang"
      value[1]: Delim[10,11] value="^"
      value[2]: Delim[11,12] value="="
      value[3]: Ident[12,14] value="en"
    prelude[3]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
#foo [lang^="en"] {
}

```

## prints {"mode":"copy"}: code

```
#foo [lang^=en] {}
```
