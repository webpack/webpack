## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] ident[16,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="appearance" name[4,14] value[16,27]
      value: Ident[16,27] value="searchfield"
```

## prints {"mode":"beautify"}: code

```
a {
  appearance: searchfield;
}

```

## prints {"mode":"minify"}: code

```
a{appearance:searchfield}
```

## prints {"mode":"copy"}: code

```
a { appearance: searchfield; }
```
