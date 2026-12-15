## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,19] colon[19,20] whitespace[20,21] ident[21,26] semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[10,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,9] value="before"
    prelude[4]: Whitespace[9,10] value=" "
    declarations: Declaration[12,26] name="display" name[12,19] value[21,26]
      value: Ident[21,26] value="block"
```

## prints {"mode":"beautify"}: code

```
a::before {
  display: block;
}

```

## prints {"mode":"minify"}: code

```
a:before{display:block}
```

## prints {"mode":"copy"}: code

```
a::before { display: block; }
```
