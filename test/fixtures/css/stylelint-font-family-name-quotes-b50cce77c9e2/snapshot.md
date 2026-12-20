## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,16] whitespace[16,17] ident[17,27] whitespace[27,28] ident[28,34] whitespace[34,35] ident[35,44] whitespace[44,45] dimension[45,49|45,47|47,49]integer delim[49,50] number[50,51]integer whitespace[51,52] string[52,67|53,66] comma[67,68] whitespace[68,69] string[69,76|70,75] comma[76,77] whitespace[77,78] ident[78,88] semicolon[88,89] whitespace[89,90] right-curly-bracket[90,91] end=91
```

## parses: tree

```
Stylesheet[0,91]
  rules: QualifiedRule[0,91] block[2,91]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,88] name="font" name[4,8] value[10,88]
      value[0]: Ident[10,16] value="italic"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,27] value="small-caps"
      value[3]: Whitespace[27,28] value=" "
      value[4]: Ident[28,34] value="bolder"
      value[5]: Whitespace[34,35] value=" "
      value[6]: Ident[35,44] value="condensed"
      value[7]: Whitespace[44,45] value=" "
      value[8]: Dimension[45,49] name="px" value=16 integer name[47,49] value[45,47]
      value[9]: Delim[49,50] value="/"
      value[10]: Number[50,51] value=3 integer value[50,51]
      value[11]: Whitespace[51,52] value=" "
      value[12]: String[52,67] value="Lucida Grande" value[53,66]
      value[13]: Comma[67,68] value=","
      value[14]: Whitespace[68,69] value=" "
      value[15]: String[69,76] value="Arial" value[70,75]
      value[16]: Comma[76,77] value=","
      value[17]: Whitespace[77,78] value=" "
      value[18]: Ident[78,88] value="sans-serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font:
    italic small-caps bolder condensed 16px/3 "Lucida Grande",
    "Arial",
    sans-serif;
}

```

## prints {"mode":"minify"}: code

```
a{font:italic small-caps bolder condensed 16px/3 Lucida Grande,Arial,sans-serif}
```

## prints {"mode":"copy"}: code

```
a { font: italic small-caps bolder condensed 16px/3 "Lucida Grande", "Arial", sans-serif; }
```
