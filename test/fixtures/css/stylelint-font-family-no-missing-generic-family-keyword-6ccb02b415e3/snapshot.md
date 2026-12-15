## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] ident[17,25] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,25] name="font-family" name[4,15] value[17,25]
      value: Ident[17,25] value="fangsong"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: fangsong;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:fangsong}
```

## prints {"mode":"copy"}: code

```
a { font-family: fangsong; }
```
