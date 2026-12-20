## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,15] whitespace[15,16] delim[16,17] whitespace[17,18] ident[18,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="color" important name[4,9] value[11,15]
      value: Ident[11,15] value="pink"
```

## prints {"mode":"beautify"}: code

```
a {
  color: pink !important;
}

```

## prints {"mode":"minify"}: code

```
a{color:pink!important}
```

## prints {"mode":"copy"}: code

```
a { color: pink ! important; }
```
