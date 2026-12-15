## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,18] colon[18,19] whitespace[19,22] string[22,27|23,26] whitespace[27,28] dimension[28,32|28,30|30,32]integer whitespace[32,35] string[35,42|36,41] whitespace[42,43] dimension[43,47|43,45|45,47]integer whitespace[47,50] string[50,57|51,56] whitespace[57,58] dimension[58,62|58,60|60,62]integer whitespace[62,63] delim[63,64] whitespace[64,65] dimension[65,68|65,66|66,68]integer whitespace[68,69] dimension[69,72|69,70|70,72]integer whitespace[72,73] dimension[73,76|73,74|74,76]integer semicolon[76,77] whitespace[77,78] right-curly-bracket[78,79] end=79
```

## parses: tree

```
Stylesheet[0,79]
  rules: QualifiedRule[0,79] block[2,79]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,76] name="grid-template" name[5,18] value[22,76]
      value[0]: String[22,27] value="a a" value[23,26]
      value[1]: Whitespace[27,28] value=" "
      value[2]: Dimension[28,32] name="px" value=40 integer name[30,32] value[28,30]
      value[3]: Whitespace[32,35] value="\n\t\t"
      value[4]: String[35,42] value="b c c" value[36,41]
      value[5]: Whitespace[42,43] value=" "
      value[6]: Dimension[43,47] name="px" value=40 integer name[45,47] value[43,45]
      value[7]: Whitespace[47,50] value="\n\t\t"
      value[8]: String[50,57] value="b c c" value[51,56]
      value[9]: Whitespace[57,58] value=" "
      value[10]: Dimension[58,62] name="px" value=40 integer name[60,62] value[58,60]
      value[11]: Whitespace[62,63] value=" "
      value[12]: Delim[63,64] value="/"
      value[13]: Whitespace[64,65] value=" "
      value[14]: Dimension[65,68] name="fr" value=1 integer name[66,68] value[65,66]
      value[15]: Whitespace[68,69] value=" "
      value[16]: Dimension[69,72] name="fr" value=1 integer name[70,72] value[69,70]
      value[17]: Whitespace[72,73] value=" "
      value[18]: Dimension[73,76] name="fr" value=1 integer name[74,76] value[73,74]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template:
    "a a" 40px
    "b c c" 40px
    "b c c" 40px / 1fr 1fr 1fr;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template:"a a"40px"b c c"40px"b c c"40px/1fr 1fr 1fr}
```

## prints {"mode":"copy"}: code

```
a {
	grid-template:
		"a a" 40px
		"b c c" 40px
		"b c c" 40px / 1fr 1fr 1fr;
}
```
