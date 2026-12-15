## tokenizes: tokens

```
whitespace[0,2] at-keyword[2,20|3,20] whitespace[20,21] ident[21,25] whitespace[25,26] left-curly-bracket[26,27] whitespace[27,36] ident[36,40] whitespace[40,41] left-curly-bracket[41,42] whitespace[42,43] ident[43,46] colon[46,47] whitespace[47,48] dimension[48,52|48,50|50,52]integer semicolon[52,53] whitespace[53,54] right-curly-bracket[54,55] whitespace[55,64] ident[64,66] whitespace[66,67] left-curly-bracket[67,68] whitespace[68,69] ident[69,72] colon[72,73] whitespace[73,74] dimension[74,78|74,76|76,78]integer semicolon[78,79] whitespace[79,80] right-curly-bracket[80,81] whitespace[81,88] right-curly-bracket[88,89] whitespace[89,94] end=94
```

## parses: tree

```
Stylesheet[0,94]
  rules: AtRule[2,89] name="-WEBKIT-KEYFRAMES" name[3,20] block[26,89]
    prelude[0]: Whitespace[20,21] value=" "
    prelude[1]: Ident[21,25] value="name"
    prelude[2]: Whitespace[25,26] value=" "
    rules[0]: QualifiedRule[36,55] block[41,55]
      prelude[0]: Ident[36,40] value="from"
      prelude[1]: Whitespace[40,41] value=" "
      declarations: Declaration[43,52] name="top" name[43,46] value[48,52]
        value: Dimension[48,52] name="px" value=10 integer name[50,52] value[48,50]
    rules[1]: QualifiedRule[64,81] block[67,81]
      prelude[0]: Ident[64,66] value="to"
      prelude[1]: Whitespace[66,67] value=" "
      declarations: Declaration[69,78] name="top" name[69,72] value[74,78]
        value: Dimension[74,78] name="px" value=20 integer name[76,78] value[74,76]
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
