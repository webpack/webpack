## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,16] whitespace[16,17] ident[17,27] whitespace[27,28] number[28,31]integer whitespace[31,32] dimension[32,36|32,34|34,36]integer delim[36,37] number[37,40]integer whitespace[40,41] string[41,57|42,56] semicolon[57,58] whitespace[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: QualifiedRule[0,60] block[2,60]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,57] name="font" name[4,8] value[10,57]
      value[0]: Ident[10,16] value="italic"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,27] value="small-caps"
      value[3]: Whitespace[27,28] value=" "
      value[4]: Number[28,31] value=400 integer value[28,31]
      value[5]: Whitespace[31,32] value=" "
      value[6]: Dimension[32,36] name="px" value=16 integer name[34,36] value[32,34]
      value[7]: Delim[36,37] value="/"
      value[8]: Number[37,40] value=500 integer value[37,40]
      value[9]: Whitespace[40,41] value=" "
      value[10]: String[41,57] value="bold font name" value[42,56]
```

## prints {"mode":"beautify"}: code

```
a {
  font: italic small-caps 400 16px/500 "bold font name";
}

```

## prints {"mode":"minify"}: code

```
a{font:italic small-caps 400 16px/500 bold font name}
```

## prints {"mode":"copy"}: code

```
a { font: italic small-caps 400 16px/500 "bold font name"; }
```
