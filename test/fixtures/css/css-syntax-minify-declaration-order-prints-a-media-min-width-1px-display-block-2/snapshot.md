## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] at-keyword[2,8|3,8] whitespace[8,9] left-parenthesis[9,10] ident[10,15] delim[15,16] delim[16,17] dimension[17,20|17,18|18,20]integer right-parenthesis[20,21] left-curly-bracket[21,22] ident[22,27] colon[27,28] ident[28,31] semicolon[31,32] ident[32,39] colon[39,40] ident[40,45] right-curly-bracket[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[1,47]
    prelude: Ident[0,1] value="a"
    rules: AtRule[2,46] name="media" name[3,8] block[21,46]
      prelude[0]: Whitespace[8,9] value=" "
      prelude[1]: SimpleBlock[9,21] value="("
        value[0]: Ident[10,15] value="width"
        value[1]: Delim[15,16] value=">"
        value[2]: Delim[16,17] value="="
        value[3]: Dimension[17,20] name="px" value=1 integer name[18,20] value[17,18]
      declarations[0]: Declaration[22,31] name="color" name[22,27] value[28,31]
        value: Ident[28,31] value="red"
      declarations[1]: Declaration[32,45] name="display" name[32,39] value[40,45]
        value: Ident[40,45] value="block"
```

## prints {"mode":"beautify"}: code

```
a {
  @media (width>=1px) {
    color: red;
    display: block;
  }
}

```

## prints {"mode":"minify"}: code

```
a{@media (width>=1px){color:red;display:block}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{@media (width>=1px){color:red;display:block}}
```

## prints {"mode":"copy"}: code

```
a{@media (width>=1px){color:red;display:block}}
```
