## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] number[14,15]integer right-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,32] colon[32,33] dimension[33,36|33,34|34,36]integer whitespace[36,37] dimension[37,40|37,38|38,40]integer semicolon[40,41] ident[41,52] colon[52,53] dimension[53,56|53,54|54,56]integer semicolon[56,57] ident[57,69] colon[69,70] dimension[70,73|70,71|71,73]integer right-curly-bracket[73,74] end=74
```

## parses: tree

```
Stylesheet[0,74]
  rules[0]: QualifiedRule[0,16] block[2,16]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,15] name="margin-top" name[3,13] value[14,15]
      value: Number[14,15] value=0 integer value[14,15]
  rules[1]: QualifiedRule[16,74] block[18,74]
    prelude[0]: Delim[16,17] value="."
    prelude[1]: Ident[17,18] value="a"
    declarations[0]: Declaration[19,40] name="margin-bottom" name[19,32] value[33,40]
      value[0]: Dimension[33,36] name="px" value=1 integer name[34,36] value[33,34]
      value[1]: Whitespace[36,37] value=" "
      value[2]: Dimension[37,40] name="px" value=2 integer name[38,40] value[37,38]
    declarations[1]: Declaration[41,56] name="margin-left" name[41,52] value[53,56]
      value: Dimension[53,56] name="px" value=2 integer name[54,56] value[53,54]
    declarations[2]: Declaration[57,73] name="margin-right" name[57,69] value[70,73]
      value: Dimension[70,73] name="px" value=2 integer name[71,73] value[70,71]
```

## prints {"mode":"beautify"}: code

```
.a {
  margin-top: 0;
}
.a {
  margin-bottom: 1px 2px;
  margin-left: 2px;
  margin-right: 2px;
}

```

## prints {"mode":"minify"}: code

```
.a{margin-top:0;margin-bottom:1px 2px;margin-left:2px;margin-right:2px}
```

## prints {"mode":"copy"}: code

```
.a{margin-top:0}.a{margin-bottom:1px 2px;margin-left:2px;margin-right:2px}
```
