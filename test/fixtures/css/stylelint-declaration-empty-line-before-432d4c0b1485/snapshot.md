## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,10|5,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] whitespace[17,21] ident[21,26] colon[26,27] whitespace[27,28] ident[28,31] semicolon[31,32] whitespace[32,34] ident[34,39] colon[39,40] whitespace[40,41] ident[41,44] semicolon[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[2,46]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[4,17] name="media" name[5,10] block[15,17]
      prelude[0]: Whitespace[10,11] value=" "
      prelude[1]: Ident[11,14] value="all"
      prelude[2]: Whitespace[14,15] value=" "
    declarations[0]: Declaration[21,31] name="color" name[21,26] value[28,31]
      value: Ident[28,31] value="red"
    declarations[1]: Declaration[34,44] name="color" name[34,39] value[41,44]
      value: Ident[41,44] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  @media all {
  }

  color: red;

  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{color:red}
```

## prints {"mode":"copy"}: code

```
a {
@media all {} 

 color: red;

color: red;}
```
