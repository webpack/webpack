## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,16] whitespace[16,17] dimension[17,21|17,19|19,21]integer whitespace[21,22] string[22,32|23,31] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="font" name[4,8] value[10,32]
      value[0]: Ident[10,16] value="italic"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Dimension[17,21] name="px" value=16 integer name[19,21] value[17,19]
      value[3]: Whitespace[21,22] value=" "
      value[4]: String[22,32] value="SomeFont" value[23,31]
```

## prints {"mode":"beautify"}: code

```
a {
  font: italic 16px "SomeFont";
}

```

## prints {"mode":"minify"}: code

```
a{font:italic 16px SomeFont}
```

## prints {"mode":"copy"}: code

```
a { font: italic 16px "SomeFont"; }
```
