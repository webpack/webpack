## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] ident[13,25] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,25] name="display" name[4,11] value[13,25]
      value: Ident[13,25] value="inline-block"
```

## prints {"mode":"beautify"}: code

```
a {
  display: inline-block;
}

```

## prints {"mode":"minify"}: code

```
a{display:inline-block}
```

## prints {"mode":"copy"}: code

```
a { display: inline-block; }
```
