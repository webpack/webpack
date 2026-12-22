## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,17] ident[17,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] ident[21,26] colon[26,27] whitespace[27,28] ident[28,31] whitespace[31,32] right-curly-bracket[32,33] whitespace[33,35] ident[35,36] whitespace[36,37] left-curly-bracket[37,38] whitespace[38,39] ident[39,44] colon[44,45] whitespace[45,46] ident[46,50] whitespace[50,51] right-curly-bracket[51,52] whitespace[52,54] ident[54,55] whitespace[55,56] left-curly-bracket[56,57] whitespace[57,58] ident[58,64] colon[64,65] whitespace[65,66] number[66,67]integer whitespace[67,68] right-curly-bracket[68,69] whitespace[69,70] right-curly-bracket[70,71] whitespace[71,72] ident[72,73] whitespace[73,74] left-curly-bracket[74,75] whitespace[75,76] ident[76,83] colon[83,84] whitespace[84,85] number[85,86]integer whitespace[86,87] right-curly-bracket[87,88] whitespace[88,89] at-keyword[89,95|90,95] whitespace[95,96] ident[96,102] whitespace[102,103] left-curly-bracket[103,104] whitespace[104,106] ident[106,107] whitespace[107,108] left-curly-bracket[108,109] whitespace[109,110] ident[110,115] colon[115,116] whitespace[116,117] ident[117,120] whitespace[120,121] right-curly-bracket[121,122] whitespace[122,123] right-curly-bracket[123,124] whitespace[124,125] end=125
```

## parses: tree

```
Stylesheet[0,125]
  rules[0]: AtRule[0,71] name="media" name[1,6] block[14,71]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    rules[0]: QualifiedRule[17,33] block[19,33]
      prelude[0]: Ident[17,18] value="a"
      prelude[1]: Whitespace[18,19] value=" "
      declarations: Declaration[21,32] name="color" name[21,26] value[28,31]
        value: Ident[28,31] value="red"
    rules[1]: QualifiedRule[35,52] block[37,52]
      prelude[0]: Ident[35,36] value="b"
      prelude[1]: Whitespace[36,37] value=" "
      declarations: Declaration[39,51] name="color" name[39,44] value[46,50]
        value: Ident[46,50] value="blue"
    rules[2]: QualifiedRule[54,69] block[56,69]
      prelude[0]: Ident[54,55] value="c"
      prelude[1]: Whitespace[55,56] value=" "
      declarations: Declaration[58,68] name="margin" name[58,64] value[66,67]
        value: Number[66,67] value=0 integer value[66,67]
  rules[1]: QualifiedRule[72,88] block[74,88]
    prelude[0]: Ident[72,73] value="z"
    prelude[1]: Whitespace[73,74] value=" "
    declarations: Declaration[76,87] name="padding" name[76,83] value[85,86]
      value: Number[85,86] value=0 integer value[85,86]
  rules[2]: AtRule[89,124] name="media" name[90,95] block[103,124]
    prelude[0]: Whitespace[95,96] value=" "
    prelude[1]: Ident[96,102] value="screen"
    prelude[2]: Whitespace[102,103] value=" "
    rules: QualifiedRule[106,122] block[108,122]
      prelude[0]: Ident[106,107] value="a"
      prelude[1]: Whitespace[107,108] value=" "
      declarations: Declaration[110,121] name="color" name[110,115] value[117,120]
        value: Ident[117,120] value="red"
```

## prints {"mode":"beautify"}: code

```
@media screen {
  a {
    color: red;
  }
  b {
    color: blue;
  }
  c {
    margin: 0;
  }
}
z {
  padding: 0;
}
@media screen {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen{b{color:blue}c{margin:0}}z{padding:0}@media screen{a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media screen {
	a { color: red }
	b { color: blue }
	c { margin: 0 }
}
z { padding: 0 }
@media screen {
	a { color: red }
}

```

## prints {"mergeRules":false,"removeDeadRules":true,"print":"cssMinify","minimizer":{"asset":"a.css"}}: code

```
@media screen{b{color:blue}c{margin:0}}z{padding:0}@media screen{a{color:red}}
── map
{"version":3,"file":"a.css","sources":["a.css"],"sourcesContent":["@media screen {\n\ta { color: red }\n\tb { color: blue }\n\tc { margin: 0 }\n}\nz { padding: 0 }\n@media screen {\n\ta { color: red }\n}\n"],"names":[],"mappings":"AAAA,cAEC,aACA,YAED,YACA,cACC"}
```
