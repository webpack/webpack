## tokenizes: tokens

```
delim[0,1] ident[1,4] colon[4,5] ident[5,10] comma[10,11] whitespace[11,13] delim[13,14] ident[14,17] colon[17,18] ident[18,23] whitespace[23,24] left-curly-bracket[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[24,26]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Colon[4,5] value=":"
    prelude[3]: Ident[5,10] value="hover"
    prelude[4]: Comma[10,11] value=","
    prelude[5]: Whitespace[11,13] value=" \n"
    prelude[6]: Delim[13,14] value="."
    prelude[7]: Ident[14,17] value="bar"
    prelude[8]: Colon[17,18] value=":"
    prelude[9]: Ident[18,23] value="hover"
    prelude[10]: Whitespace[23,24] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo:hover,
.bar:hover {
}

```

## prints {"mode":"copy"}: code

```
.foo:hover, 
.bar:hover {}
```
