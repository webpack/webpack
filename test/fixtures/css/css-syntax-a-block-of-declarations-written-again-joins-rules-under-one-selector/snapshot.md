## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] dimension[14,17|14,15|15,17]integer right-curly-bracket[17,18] whitespace[18,19] delim[19,20] ident[20,21] left-curly-bracket[21,22] ident[22,34] colon[34,35] dimension[35,38|35,36|36,38]integer semicolon[38,39] ident[39,52] colon[52,53] dimension[53,56|53,54|54,56]integer semicolon[56,57] ident[57,68] colon[68,69] dimension[69,72|69,70|70,72]integer semicolon[72,73] ident[73,74] colon[74,75] url[75,84|79,83] right-curly-bracket[84,85] end=85
```

## parses: tree

```
Stylesheet[0,85]
  rules[0]: QualifiedRule[0,18] block[2,18]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,17] name="margin-top" name[3,13] value[14,17]
      value: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
  rules[1]: QualifiedRule[19,85] block[21,85]
    prelude[0]: Delim[19,20] value="."
    prelude[1]: Ident[20,21] value="a"
    declarations[0]: Declaration[22,38] name="margin-right" name[22,34] value[35,38]
      value: Dimension[35,38] name="px" value=2 integer name[36,38] value[35,36]
    declarations[1]: Declaration[39,56] name="margin-bottom" name[39,52] value[53,56]
      value: Dimension[53,56] name="px" value=3 integer name[54,56] value[53,54]
    declarations[2]: Declaration[57,72] name="margin-left" name[57,68] value[69,72]
      value: Dimension[69,72] name="px" value=4 integer name[70,72] value[69,70]
    declarations[3]: Declaration[73,84] name="z" name[73,74] value[75,84]
      value: Url[75,84] value="a'b" value[79,83]
```

## prints {"mode":"beautify"}: code

```
.a {
  margin-top: 1px;
}
.a {
  margin-right: 2px;
  margin-bottom: 3px;
  margin-left: 4px;
  z: url(a\'b);
}

```

## prints {"mode":"minify"}: code

```
.a{margin:1px 2px 3px 4px;z:url(a\'b)}
```

## prints {"mode":"copy"}: code

```
.a{margin-top:1px}
.a{margin-right:2px;margin-bottom:3px;margin-left:4px;z:url(a\'b)}
```
