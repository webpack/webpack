## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] at-keyword[10,22|11,22] semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,22] name="font" name[4,8] value[10,22]
      value: AtKeyword[10,22] value="font-family" name[11,22]
```

## prints {"mode":"beautify"}: code

```
a {
  font: @font-family;
}

```

## prints {"mode":"minify"}: code

```
a{font:@font-family}
```

## prints {"mode":"copy"}: code

```
a { font: @font-family; }
```
