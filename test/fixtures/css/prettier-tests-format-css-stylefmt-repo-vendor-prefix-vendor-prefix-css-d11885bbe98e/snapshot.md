## tokenizes: tokens

```
delim[0,1] ident[1,6] whitespace[6,7] left-curly-bracket[7,8] ident[8,26] colon[26,27] ident[27,37] semicolon[37,38] ident[38,48] colon[48,49] ident[49,59] whitespace[59,62] right-curly-bracket[62,63] whitespace[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules: QualifiedRule[0,63] block[7,63]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="class"
    prelude[2]: Whitespace[6,7] value="\n"
    declarations[0]: Declaration[8,37] name="-webkit-box-sizing" name[8,26] value[27,37]
      value: Ident[27,37] value="border-box"
    declarations[1]: Declaration[38,62] name="box-sizing" name[38,48] value[49,59]
      value: Ident[49,59] value="border-box"
```

## prints {"mode":"beautify"}: code

```
.class {
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
}

```

## prints {"mode":"minify"}: code

```
.class{-webkit-box-sizing:border-box;box-sizing:border-box}
```

## prints {"mode":"copy"}: code

```
.class
{-webkit-box-sizing:border-box;box-sizing:border-box


}

```
