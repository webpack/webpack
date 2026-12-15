## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,18] colon[18,19] whitespace[19,22] string[22,29|23,28] whitespace[29,30] dimension[30,34|30,32|32,34]integer whitespace[34,37] string[37,44|38,43] whitespace[44,45] dimension[45,49|45,47|47,49]integer whitespace[49,52] string[52,59|53,58] whitespace[59,60] dimension[60,64|60,62|62,64]integer whitespace[64,65] delim[65,66] whitespace[66,67] dimension[67,70|67,68|68,70]integer whitespace[70,71] dimension[71,74|71,72|72,74]integer whitespace[74,75] dimension[75,78|75,76|76,78]integer semicolon[78,79] whitespace[79,80] right-curly-bracket[80,81] end=81
```

## parses: tree

```
Stylesheet[0,81]
  rules: QualifiedRule[0,81] block[2,81]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,78] name="grid-template" name[5,18] value[22,78]
      value[0]: String[22,29] value="a a a" value[23,28]
      value[1]: Whitespace[29,30] value=" "
      value[2]: Dimension[30,34] name="px" value=40 integer name[32,34] value[30,32]
      value[3]: Whitespace[34,37] value="\n\t\t"
      value[4]: String[37,44] value="b c c" value[38,43]
      value[5]: Whitespace[44,45] value=" "
      value[6]: Dimension[45,49] name="px" value=40 integer name[47,49] value[45,47]
      value[7]: Whitespace[49,52] value="\n\t\t"
      value[8]: String[52,59] value="b c c" value[53,58]
      value[9]: Whitespace[59,60] value=" "
      value[10]: Dimension[60,64] name="px" value=40 integer name[62,64] value[60,62]
      value[11]: Whitespace[64,65] value=" "
      value[12]: Delim[65,66] value="/"
      value[13]: Whitespace[66,67] value=" "
      value[14]: Dimension[67,70] name="fr" value=1 integer name[68,70] value[67,68]
      value[15]: Whitespace[70,71] value=" "
      value[16]: Dimension[71,74] name="fr" value=1 integer name[72,74] value[71,72]
      value[17]: Whitespace[74,75] value=" "
      value[18]: Dimension[75,78] name="fr" value=1 integer name[76,78] value[75,76]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template:
    "a a a" 40px
    "b c c" 40px
    "b c c" 40px / 1fr 1fr 1fr;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template:"a a a"40px"b c c"40px"b c c"40px/1fr 1fr 1fr}
```

## prints {"mode":"copy"}: code

```
a {
	grid-template:
		"a a a" 40px
		"b c c" 40px
		"b c c" 40px / 1fr 1fr 1fr;
}
```
