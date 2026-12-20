## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,16] colon[16,17] whitespace[17,18] ident[18,25] semicolon[25,26] whitespace[26,27] ident[27,37] colon[37,38] whitespace[38,39] ident[39,45] semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[4,48]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    declarations[0]: Declaration[6,25] name="overflow-y" name[6,16] value[18,25]
      value: Ident[18,25] value="visible"
    declarations[1]: Declaration[27,45] name="overflow-x" name[27,37] value[39,45]
      value: Ident[39,45] value="hidden"
```

## prints {"mode":"beautify"}: code

```
div {
  overflow-y: visible;
  overflow-x: hidden;
}

```

## prints {"mode":"minify"}: code

```
div{overflow:hidden visible}
```

## prints {"mode":"copy"}: code

```
div { overflow-y: visible; overflow-x: hidden; }
```
