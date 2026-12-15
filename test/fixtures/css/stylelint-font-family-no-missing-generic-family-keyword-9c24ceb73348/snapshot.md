## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] string[17,36|18,35] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,36] name="font-family" name[4,15] value[17,36]
      value: String[17,36] value="Apple Color Emoji" value[18,35]
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: "Apple Color Emoji";
}

```

## prints {"mode":"minify"}: code

```
a{font-family:Apple Color Emoji}
```

## prints {"mode":"copy"}: code

```
a { font-family: "Apple Color Emoji"; }
```
