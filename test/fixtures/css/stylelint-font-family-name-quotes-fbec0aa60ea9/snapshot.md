## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] ident[17,18] semicolon[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[2,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,18] name="font-family" name[4,15] value[17,18]
      value: Ident[17,18] value="ᄀ"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: ᄀ;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:ᄀ}
```

## prints {"mode":"copy"}: code

```
a { font-family: ᄀ; }
```
