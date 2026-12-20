## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,19] colon[19,20] whitespace[20,21] ident[21,27] semicolon[27,28] whitespace[28,29] ident[29,40] colon[40,41] whitespace[41,42] ident[42,45] semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[4,48]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    declarations[0]: Declaration[6,27] name="justify-items" name[6,19] value[21,27]
      value: Ident[21,27] value="center"
    declarations[1]: Declaration[29,45] name="align-items" name[29,40] value[42,45]
      value: Ident[42,45] value="end"
```

## prints {"mode":"beautify"}: code

```
div {
  justify-items: center;
  align-items: end;
}

```

## prints {"mode":"minify"}: code

```
div{place-items:end center}
```

## prints {"mode":"copy"}: code

```
div { justify-items: center; align-items: end; }
```
