## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,16] whitespace[16,17] delim[17,18] ident[18,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="color" name[4,9] value[11,26]
      value[0]: Ident[11,16] value="green"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Delim[17,18] value="!"
      value[3]: Ident[18,26] value="ImPrTaNt"
```

## prints {"mode":"beautify"}: code

```
a {
  color: green !imprtant;
}

```

## prints {"mode":"minify"}: code

```
a{color:green!imprtant}
```

## prints {"mode":"copy"}: code

```
a { color: green !ImPrTaNt }
```
