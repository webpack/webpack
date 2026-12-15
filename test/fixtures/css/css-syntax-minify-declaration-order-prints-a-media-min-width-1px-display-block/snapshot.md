## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] at-keyword[2,8|3,8] whitespace[8,9] left-parenthesis[9,10] ident[10,19] colon[19,20] dimension[20,23|20,21|21,23]integer right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,32] colon[32,33] ident[33,38] semicolon[38,39] ident[39,44] colon[44,45] ident[45,48] right-curly-bracket[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[1,50]
    prelude: Ident[0,1] value="a"
    rules: AtRule[2,49] name="media" name[3,8] block[24,49]
      prelude[0]: Whitespace[8,9] value=" "
      prelude[1]: SimpleBlock[9,24] value="("
        value[0]: Ident[10,19] value="min-width"
        value[1]: Colon[19,20] value=":"
        value[2]: Dimension[20,23] name="px" value=1 integer name[21,23] value[20,21]
      declarations[0]: Declaration[25,38] name="display" name[25,32] value[33,38]
        value: Ident[33,38] value="block"
      declarations[1]: Declaration[39,48] name="color" name[39,44] value[45,48]
        value: Ident[45,48] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  @media (min-width: 1px) {
    display: block;
    color: red;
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
a{@media (min-width:1px){display:block;color:red}}
```
