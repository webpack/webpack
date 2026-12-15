## tokenizes: tokens

```
delim[0,1] ident[1,4] delim[4,5] whitespace[5,6] delim[6,7] ident[7,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[10,21]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="one"
    prelude[2]: Delim[4,5] value=">"
    prelude[3]: Whitespace[5,6] value=" "
    prelude[4]: Delim[6,7] value="."
    prelude[5]: Ident[7,10] value="two"
    declarations: Declaration[11,20] name="color" name[11,16] value[17,20]
      value: Ident[17,20] value="red"
```

## prints {"mode":"beautify"}: code

```
.one > .two {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.one>.two{color:red}
```

## prints {"mode":"copy"}: code

```
.one> .two{color:red}
```
