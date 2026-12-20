## tokenizes: tokens

```
whitespace[0,7] at-keyword[7,25|8,25] whitespace[25,26] ident[26,30] whitespace[30,31] left-curly-bracket[31,32] whitespace[32,41] ident[41,45] whitespace[45,46] left-curly-bracket[46,47] whitespace[47,48] ident[48,51] colon[51,52] whitespace[52,53] dimension[53,57|53,55|55,57]integer semicolon[57,58] whitespace[58,59] right-curly-bracket[59,60] whitespace[60,69] ident[69,71] whitespace[71,72] left-curly-bracket[72,73] whitespace[73,74] ident[74,77] colon[77,78] whitespace[78,79] dimension[79,83|79,81|81,83]integer semicolon[83,84] whitespace[84,85] right-curly-bracket[85,86] whitespace[86,93] right-curly-bracket[93,94] whitespace[94,99] end=99
```

## parses: tree

```
Stylesheet[0,99]
  rules: AtRule[7,94] name="-WEBKIT-KEYFRAMES" name[8,25] block[31,94]
    prelude[0]: Whitespace[25,26] value=" "
    prelude[1]: Ident[26,30] value="name"
    prelude[2]: Whitespace[30,31] value=" "
    rules[0]: QualifiedRule[41,60] block[46,60]
      prelude[0]: Ident[41,45] value="from"
      prelude[1]: Whitespace[45,46] value=" "
      declarations: Declaration[48,57] name="top" name[48,51] value[53,57]
        value: Dimension[53,57] name="px" value=10 integer name[55,57] value[53,55]
    rules[1]: QualifiedRule[69,86] block[72,86]
      prelude[0]: Ident[69,71] value="to"
      prelude[1]: Whitespace[71,72] value=" "
      declarations: Declaration[74,83] name="top" name[74,77] value[79,83]
        value: Dimension[79,83] name="px" value=20 integer name[81,83] value[79,81]
```

## prints {"mode":"beautify"}: code

```
@-webkit-keyframes name {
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
@-webkit-keyframes name{0%{top:10px}to{top:20px}}
```

## prints {"mode":"copy"}: code

```

      @-WEBKIT-KEYFRAMES name {
        from { top: 10px; }
        to { top: 20px; }
      }
    
```
