## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,16] whitespace[16,17] ident[17,27] whitespace[27,28] ident[28,32] whitespace[32,33] dimension[33,37|33,35|35,37]integer whitespace[37,38] ident[38,46] semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[2,49]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,46] name="font" name[4,8] value[10,46]
      value[0]: Ident[10,16] value="italic"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,27] value="small-caps"
      value[3]: Whitespace[27,28] value=" "
      value[4]: Ident[28,32] value="bold"
      value[5]: Whitespace[32,33] value=" "
      value[6]: Dimension[33,37] name="px" value=12 integer name[35,37] value[33,35]
      value[7]: Whitespace[37,38] value=" "
      value[8]: Ident[38,46] value="fangsong"
```

## prints {"mode":"beautify"}: code

```
a {
  font: italic small-caps bold 12px fangsong;
}

```

## prints {"mode":"minify"}: code

```
a{font:italic small-caps 700 12px fangsong}
```

## prints {"mode":"copy"}: code

```
a { font: italic small-caps bold 12px fangsong; }
```
