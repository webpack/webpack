## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,16] whitespace[16,17] at-keyword[17,26|18,26] whitespace[26,27] dimension[27,31|27,29|29,31]integer semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="font" name[4,8] value[10,31]
      value[0]: Ident[10,16] value="italic"
      value[1]: Whitespace[16,17] value=" "
      value[2]: AtKeyword[17,26] value="less-666" name[18,26]
      value[3]: Whitespace[26,27] value=" "
      value[4]: Dimension[27,31] name="px" value=20 integer name[29,31] value[27,29]
```

## prints {"mode":"beautify"}: code

```
a {
  font: italic @less-666 20px;
}

```

## prints {"mode":"minify"}: code

```
a{font:italic@less-666 20px}
```

## prints {"mode":"copy"}: code

```
a { font: italic @less-666 20px; }
```
