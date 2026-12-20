## tokenizes: tokens

```
whitespace[0,7] at-keyword[7,22|8,22] whitespace[22,23] ident[23,27] whitespace[27,28] left-curly-bracket[28,29] whitespace[29,38] ident[38,42] whitespace[42,43] left-curly-bracket[43,44] whitespace[44,45] ident[45,48] colon[48,49] whitespace[49,50] dimension[50,54|50,52|52,54]integer semicolon[54,55] whitespace[55,56] right-curly-bracket[56,57] whitespace[57,66] ident[66,68] whitespace[68,69] left-curly-bracket[69,70] whitespace[70,71] ident[71,74] colon[74,75] whitespace[75,76] dimension[76,80|76,78|78,80]integer semicolon[80,81] whitespace[81,82] right-curly-bracket[82,83] whitespace[83,90] right-curly-bracket[90,91] whitespace[91,96] end=96
```

## parses: tree

```
Stylesheet[0,96]
  rules: AtRule[7,91] name="-moz-keyframes" name[8,22] block[28,91]
    prelude[0]: Whitespace[22,23] value=" "
    prelude[1]: Ident[23,27] value="name"
    prelude[2]: Whitespace[27,28] value=" "
    rules[0]: QualifiedRule[38,57] block[43,57]
      prelude[0]: Ident[38,42] value="from"
      prelude[1]: Whitespace[42,43] value=" "
      declarations: Declaration[45,54] name="top" name[45,48] value[50,54]
        value: Dimension[50,54] name="px" value=10 integer name[52,54] value[50,52]
    rules[1]: QualifiedRule[66,83] block[69,83]
      prelude[0]: Ident[66,68] value="to"
      prelude[1]: Whitespace[68,69] value=" "
      declarations: Declaration[71,80] name="top" name[71,74] value[76,80]
        value: Dimension[76,80] name="px" value=20 integer name[78,80] value[76,78]
```

## prints {"mode":"beautify"}: code

```
@-moz-keyframes name {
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
@-moz-keyframes name{0%{top:10px}to{top:20px}}
```

## prints {"mode":"copy"}: code

```

      @-moz-keyframes name {
        from { top: 10px; }
        to { top: 20px; }
      }
    
```
