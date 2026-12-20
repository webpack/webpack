## tokenizes: tokens

```
hash[0,4|1,4]# left-square-bracket[4,5] ident[5,9] delim[9,10] delim[10,11] ident[11,13] right-square-bracket[13,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[15,17]
    prelude[0]: Hash[0,4] value="foo" id name[1,4]
    prelude[1]: SimpleBlock[4,14] value="["
      value[0]: Ident[5,9] value="lang"
      value[1]: Delim[9,10] value="^"
      value[2]: Delim[10,11] value="="
      value[3]: Ident[11,13] value="en"
    prelude[2]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
#foo[lang^="en"] {
}

```

## prints {"mode":"copy"}: code

```
#foo[lang^=en] {}
```
