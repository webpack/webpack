## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] url[14,26|18,25] semicolon[26,27] ident[27,32] colon[32,33] ident[33,36] semicolon[36,37] ident[37,40] colon[40,41] dimension[41,44|41,42|42,44]integer right-curly-bracket[44,45] delim[45,46] ident[46,47] left-curly-bracket[47,48] ident[48,51] colon[51,52] number[52,53]integer right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules[0]: QualifiedRule[0,45] block[2,45]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,26] name="background" name[3,13] value[14,26]
      value: Url[14,26] value="a{b.png" value[18,25]
    declarations[1]: Declaration[27,36] name="color" name[27,32] value[33,36]
      value: Ident[33,36] value="red"
    declarations[2]: Declaration[37,44] name="top" name[37,40] value[41,44]
      value: Dimension[41,44] name="px" value=1 integer name[42,44] value[41,42]
  rules[1]: QualifiedRule[45,54] block[47,54]
    prelude[0]: Delim[45,46] value="."
    prelude[1]: Ident[46,47] value="a"
    declarations: Declaration[48,53] name="top" name[48,51] value[52,53]
      value: Number[52,53] value=0 integer value[52,53]
```

## prints {"mode":"beautify"}: code

```
.a {
  background: url(a{b.png);
  color: red;
  top: 1px;
}
.a {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
.a{color:red;background:url(a{b.png);top:1px}.a{top:0}
```

## prints {"mode":"minify","transforms":{"reorderDeclarations":false}}: code

```
.a{background:url(a{b.png);color:red;top:1px}.a{top:0}
```

## prints {"mode":"minify","transforms":{"reorderDeclarations":true}}: code

```
.a{color:red;background:url(a{b.png);top:1px}.a{top:0}
```

## prints {"mode":"copy"}: code

```
.a{background:url(a{b.png);color:red;top:1px}.a{top:0}
```
