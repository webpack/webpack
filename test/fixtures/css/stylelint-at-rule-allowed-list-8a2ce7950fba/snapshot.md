## tokenizes: tokens

```
whitespace[0,7] at-keyword[7,17|8,17] whitespace[17,18] ident[18,22] whitespace[22,23] left-curly-bracket[23,24] whitespace[24,33] ident[33,37] whitespace[37,38] left-curly-bracket[38,39] whitespace[39,40] ident[40,43] colon[43,44] whitespace[44,45] dimension[45,49|45,47|47,49]integer semicolon[49,50] whitespace[50,51] right-curly-bracket[51,52] whitespace[52,61] ident[61,63] whitespace[63,64] left-curly-bracket[64,65] whitespace[65,66] ident[66,69] colon[69,70] whitespace[70,71] dimension[71,75|71,73|73,75]integer semicolon[75,76] whitespace[76,77] right-curly-bracket[77,78] whitespace[78,85] right-curly-bracket[85,86] whitespace[86,91] end=91
```

## parses: tree

```
Stylesheet[0,91]
  rules: AtRule[7,86] name="keyframes" name[8,17] block[23,86]
    prelude[0]: Whitespace[17,18] value=" "
    prelude[1]: Ident[18,22] value="name"
    prelude[2]: Whitespace[22,23] value=" "
    rules[0]: QualifiedRule[33,52] block[38,52]
      prelude[0]: Ident[33,37] value="from"
      prelude[1]: Whitespace[37,38] value=" "
      declarations: Declaration[40,49] name="top" name[40,43] value[45,49]
        value: Dimension[45,49] name="px" value=10 integer name[47,49] value[45,47]
    rules[1]: QualifiedRule[61,78] block[64,78]
      prelude[0]: Ident[61,63] value="to"
      prelude[1]: Whitespace[63,64] value=" "
      declarations: Declaration[66,75] name="top" name[66,69] value[71,75]
        value: Dimension[71,75] name="px" value=20 integer name[73,75] value[71,73]
```

## prints {"mode":"beautify"}: code

```
@keyframes name {
  from {
    top: 10px;
  }
  to {
    top: 20px;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes name{0%{top:10px}to{top:20px}}
```

## prints {"mode":"copy"}: code

```

      @keyframes name {
        from { top: 10px; }
        to { top: 20px; }
      }
    
```
