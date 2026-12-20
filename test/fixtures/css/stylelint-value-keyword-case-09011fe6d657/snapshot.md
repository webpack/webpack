## tokenizes: tokens

```
delim[0,1] ident[1,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,25] colon[25,26] whitespace[26,27] ident[27,32] whitespace[32,33] dimension[33,36|33,34|34,36]integer whitespace[36,37] ident[37,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[10,45]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,9] value="bordered"
    prelude[2]: Whitespace[9,10] value=" "
    declarations: Declaration[12,42] name="border-bottom" name[12,25] value[27,42]
      value[0]: Ident[27,32] value="SOLID"
      value[1]: Whitespace[32,33] value=" "
      value[2]: Dimension[33,36] name="px" value=2 integer name[34,36] value[33,34]
      value[3]: Whitespace[36,37] value=" "
      value[4]: Ident[37,42] value="BLOCK"
```

## prints {"mode":"beautify"}: code

```
.bordered {
  border-bottom: solid 2px block;
}

```

## prints {"mode":"minify"}: code

```
.bordered{border-bottom:solid 2px block}
```

## prints {"mode":"copy"}: code

```
.bordered { border-bottom: SOLID 2px BLOCK; }
```
