## tokenizes: tokens

```
colon[0,1] colon[1,2] ident[2,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[14,17]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,13] value="search-text"
    prelude[3]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
::search-text {
}

```

## prints {"mode":"copy"}: code

```
::search-text { }
```
