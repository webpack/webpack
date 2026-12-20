## tokenizes: tokens

```
delim[0,1] ident[1,7] whitespace[7,8] left-curly-bracket[8,9] whitespace[9,10] ident[10,17] colon[17,18] whitespace[18,19] ident[19,24] semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[8,27]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,7] value="ablock"
    prelude[2]: Whitespace[7,8] value=" "
    declarations: Declaration[10,24] name="display" name[10,17] value[19,24]
      value: Ident[19,24] value="BLOCK"
```

## prints {"mode":"beautify"}: code

```
.ablock {
  display: block;
}

```

## prints {"mode":"minify"}: code

```
.ablock{display:block}
```

## prints {"mode":"copy"}: code

```
.ablock { display: BLOCK; }
```
