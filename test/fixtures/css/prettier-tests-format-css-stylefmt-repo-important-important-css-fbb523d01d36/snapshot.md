## tokenizes: tokens

```
delim[0,1] ident[1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,11] ident[11,16] colon[16,17] whitespace[17,18] ident[18,21] whitespace[21,24] delim[24,25] whitespace[25,28] ident[28,37] semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] whitespace[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,40] block[7,40]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="class"
    prelude[2]: Whitespace[6,7] value=" "
    declarations: Declaration[11,37] name="color" important name[11,16] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
.class {
  color: red !important;
}

```

## prints {"mode":"minify"}: code

```
.class{color:red!important}
```

## prints {"mode":"copy"}: code

```
.class {
  color: red   !   important;
}

```
