## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,16] whitespace[16,17] number[17,20]integer whitespace[20,21] dimension[21,25|21,23|23,25]integer delim[25,26] dimension[26,30|26,28|28,30]integer whitespace[30,31] string[31,38|32,37] comma[38,39] whitespace[39,40] ident[40,45] semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[2,48]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,45] name="font" name[4,8] value[10,45]
      value[0]: Ident[10,16] value="italic"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Number[17,20] value=300 integer value[17,20]
      value[3]: Whitespace[20,21] value=" "
      value[4]: Dimension[21,25] name="px" value=16 integer name[23,25] value[21,23]
      value[5]: Delim[25,26] value="/"
      value[6]: Dimension[26,30] name="px" value=30 integer name[28,30] value[26,28]
      value[7]: Whitespace[30,31] value=" "
      value[8]: String[31,38] value="Arial" value[32,37]
      value[9]: Comma[38,39] value=","
      value[10]: Whitespace[39,40] value=" "
      value[11]: Ident[40,45] value="serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font:
    italic 300 16px/30px "Arial",
    serif;
}

```

## prints {"mode":"minify"}: code

```
a{font:italic 300 16px/30px Arial,serif}
```

## prints {"mode":"copy"}: code

```
a { font: italic 300 16px/30px "Arial", serif; }
```
