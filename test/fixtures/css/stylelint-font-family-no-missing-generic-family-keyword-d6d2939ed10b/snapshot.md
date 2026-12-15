## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] string[17,29|18,28] comma[29,30] whitespace[30,31] ident[31,39] semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,39] name="font-family" name[4,15] value[17,39]
      value[0]: String[17,29] value="Noto Serif" value[18,28]
      value[1]: Comma[29,30] value=","
      value[2]: Whitespace[30,31] value=" "
      value[3]: Ident[31,39] value="fangsong"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: "Noto Serif", fangsong;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:Noto Serif,fangsong}
```

## prints {"mode":"copy"}: code

```
a { font-family: "Noto Serif", fangsong; }
```
