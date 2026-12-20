## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,16] whitespace[16,17] dimension[17,20|17,18|18,20]integer whitespace[20,21] ident[21,32] comma[32,33] whitespace[33,34] ident[34,44] semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[2,47]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,44] name="font" name[4,8] value[10,44]
      value[0]: Ident[10,16] value="ITALIC"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Dimension[17,20] name="em" value=2 integer name[18,20] value[17,18]
      value[3]: Whitespace[20,21] value=" "
      value[4]: Ident[21,32] value="fOnT-FaMiLy"
      value[5]: Comma[32,33] value=","
      value[6]: Whitespace[33,34] value=" "
      value[7]: Ident[34,44] value="sans-serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font:
    italic 2em fOnT-FaMiLy,
    sans-serif;
}

```

## prints {"mode":"minify"}: code

```
a{font:italic 2em fOnT-FaMiLy,sans-serif}
```

## prints {"mode":"copy"}: code

```
a { font: ITALIC 2em fOnT-FaMiLy, sans-serif; }
```
