## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,18] colon[18,19] whitespace[19,20] ident[20,26] semicolon[26,27] whitespace[27,28] ident[28,38] colon[38,39] whitespace[39,40] ident[40,43] semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[4,46]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    declarations[0]: Declaration[6,26] name="justify-self" name[6,18] value[20,26]
      value: Ident[20,26] value="center"
    declarations[1]: Declaration[28,43] name="align-self" name[28,38] value[40,43]
      value: Ident[40,43] value="end"
```

## prints {"mode":"beautify"}: code

```
div {
  justify-self: center;
  align-self: end;
}

```

## prints {"mode":"minify"}: code

```
div{place-self:end center}
```

## prints {"mode":"copy"}: code

```
div { justify-self: center; align-self: end; }
```
