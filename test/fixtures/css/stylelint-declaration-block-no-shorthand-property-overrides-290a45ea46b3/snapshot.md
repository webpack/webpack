## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,12] colon[12,13] whitespace[13,14] ident[14,18] semicolon[18,19] whitespace[19,20] ident[20,35] colon[35,36] whitespace[36,37] ident[37,43] semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[2,46]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,18] name="overflow" name[4,12] value[14,18]
      value: Ident[14,18] value="auto"
    declarations[1]: Declaration[20,43] name="overflow-inline" name[20,35] value[37,43]
      value: Ident[37,43] value="hidden"
```

## prints {"mode":"beautify"}: code

```
a {
  overflow: auto;
  overflow-inline: hidden;
}

```

## prints {"mode":"minify"}: code

```
a{overflow:auto;overflow-inline:hidden}
```

## prints {"mode":"copy"}: code

```
a { overflow: auto; overflow-inline: hidden; }
```
