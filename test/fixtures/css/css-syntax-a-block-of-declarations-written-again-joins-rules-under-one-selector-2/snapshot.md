## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] dimension[14,17|14,15|15,17]integer semicolon[17,18] ident[18,30] colon[30,31] dimension[31,34|31,32|32,34]integer right-curly-bracket[34,35] whitespace[35,36] delim[36,37] ident[37,38] left-curly-bracket[38,39] ident[39,52] colon[52,53] dimension[53,56|53,54|54,56]integer semicolon[56,57] ident[57,68] colon[68,69] dimension[69,72|69,70|70,72]integer semicolon[72,73] ident[73,83] colon[83,84] url[84,99|88,98] right-curly-bracket[99,100] end=100
```

## parses: tree

```
Stylesheet[0,100]
  rules[0]: QualifiedRule[0,35] block[2,35]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,17] name="margin-top" name[3,13] value[14,17]
      value: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
    declarations[1]: Declaration[18,34] name="margin-right" name[18,30] value[31,34]
      value: Dimension[31,34] name="px" value=2 integer name[32,34] value[31,32]
  rules[1]: QualifiedRule[36,100] block[38,100]
    prelude[0]: Delim[36,37] value="."
    prelude[1]: Ident[37,38] value="a"
    declarations[0]: Declaration[39,56] name="margin-bottom" name[39,52] value[53,56]
      value: Dimension[53,56] name="px" value=3 integer name[54,56] value[53,54]
    declarations[1]: Declaration[57,72] name="margin-left" name[57,68] value[69,72]
      value: Dimension[69,72] name="px" value=4 integer name[70,72] value[69,70]
    declarations[2]: Declaration[73,99] name="background" name[73,83] value[84,99]
      value: Url[84,99] value="./x'y.png" value[88,98]
```

## prints {"mode":"beautify"}: code

```
.a {
  margin-top: 1px;
  margin-right: 2px;
}
.a {
  margin-bottom: 3px;
  margin-left: 4px;
  background: url(./x\'y.png);
}

```

## prints {"mode":"minify"}: code

```
.a{background:url(./x\'y.png);margin:1px 2px 3px 4px}
```

## prints {"mode":"copy"}: code

```
.a{margin-top:1px;margin-right:2px}
.a{margin-bottom:3px;margin-left:4px;background:url(./x\'y.png)}
```
