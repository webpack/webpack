## tokenizes: tokens

```
ident[0,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] ident[9,16] colon[16,17] whitespace[17,18] ident[18,23] semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[7,26]
    prelude[0]: Ident[0,6] value="ablock"
    prelude[1]: Whitespace[6,7] value=" "
    declarations: Declaration[9,23] name="display" name[9,16] value[18,23]
      value: Ident[18,23] value="BLOCK"
```

## prints {"mode":"beautify"}: code

```
ablock {
  display: block;
}

```

## prints {"mode":"minify"}: code

```
ablock{display:block}
```

## prints {"mode":"copy"}: code

```
ablock { display: BLOCK; }
```
