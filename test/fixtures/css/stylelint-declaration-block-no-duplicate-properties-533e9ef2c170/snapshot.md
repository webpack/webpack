## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,14] whitespace[14,15] delim[15,16] ident[16,25] semicolon[25,26] whitespace[26,27] ident[27,32] colon[32,33] whitespace[33,34] ident[34,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,25] name="color" important name[4,9] value[11,14]
      value: Ident[11,14] value="red"
    declarations[1]: Declaration[27,38] name="color" name[27,32] value[34,38]
      value: Ident[34,38] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red !important;
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
a{color:red!important;color:blue}
```

## prints {"mode":"copy"}: code

```
a { color: red !important; color: blue; }
```
