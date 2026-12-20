## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,6] colon[6,7] dimension[7,10|7,8|8,10]integer semicolon[10,11] ident[11,18] colon[18,19] ident[19,24] semicolon[24,25] ident[25,31] colon[31,32] dimension[32,35|32,33|33,35]integer whitespace[35,36] dimension[36,39|36,37|37,39]integer right-curly-bracket[39,40] delim[40,41] ident[41,42] left-curly-bracket[42,43] ident[43,46] colon[46,47] ident[47,52] semicolon[52,53] ident[53,59] colon[59,60] dimension[60,63|60,61|61,63]integer whitespace[63,64] ident[64,69] whitespace[69,70] ident[70,73] right-curly-bracket[73,74] ident[74,78] left-curly-bracket[78,79] ident[79,95] colon[95,96] ident[96,100] right-curly-bracket[100,101] ident[101,103] delim[103,104] ident[104,105] left-curly-bracket[105,106] ident[106,109] colon[109,110] ident[110,115] semicolon[115,116] ident[116,122] colon[122,123] dimension[123,126|123,124|124,126]integer whitespace[126,127] ident[127,132] whitespace[132,133] ident[133,136] right-curly-bracket[136,137] end=137
```

## parses: tree

```
Stylesheet[0,137]
  rules[0]: QualifiedRule[0,40] block[2,40]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="z"
    declarations[0]: Declaration[3,10] name="top" name[3,6] value[7,10]
      value: Dimension[7,10] name="px" value=2 integer name[8,10] value[7,8]
    declarations[1]: Declaration[11,24] name="display" name[11,18] value[19,24]
      value: Ident[19,24] value="block"
    declarations[2]: Declaration[25,39] name="margin" name[25,31] value[32,39]
      value[0]: Dimension[32,35] name="px" value=2 integer name[33,35] value[32,33]
      value[1]: Whitespace[35,36] value=" "
      value[2]: Dimension[36,39] name="px" value=3 integer name[37,39] value[36,37]
  rules[1]: QualifiedRule[40,74] block[42,74]
    prelude[0]: Delim[40,41] value="."
    prelude[1]: Ident[41,42] value="z"
    declarations[0]: Declaration[43,52] name="all" name[43,46] value[47,52]
      value: Ident[47,52] value="unset"
    declarations[1]: Declaration[53,73] name="border" name[53,59] value[60,73]
      value[0]: Dimension[60,63] name="px" value=1 integer name[61,63] value[60,61]
      value[1]: Whitespace[63,64] value=" "
      value[2]: Ident[64,69] value="solid"
      value[3]: Whitespace[69,70] value=" "
      value[4]: Ident[70,73] value="red"
  rules[2]: QualifiedRule[74,101] block[78,101]
    prelude: Ident[74,78] value="span"
    declarations: Declaration[79,100] name="border-top-color" name[79,95] value[96,100]
      value: Ident[96,100] value="blue"
  rules[3]: QualifiedRule[101,137] block[105,137]
    prelude[0]: Ident[101,103] value="h2"
    prelude[1]: Delim[103,104] value="."
    prelude[2]: Ident[104,105] value="y"
    declarations[0]: Declaration[106,115] name="all" name[106,109] value[110,115]
      value: Ident[110,115] value="unset"
    declarations[1]: Declaration[116,136] name="border" name[116,122] value[123,136]
      value[0]: Dimension[123,126] name="px" value=1 integer name[124,126] value[123,124]
      value[1]: Whitespace[126,127] value=" "
      value[2]: Ident[127,132] value="solid"
      value[3]: Whitespace[132,133] value=" "
      value[4]: Ident[133,136] value="red"
```

## prints {"mode":"beautify"}: code

```
.z {
  top: 2px;
  display: block;
  margin: 2px 3px;
}
.z {
  all: unset;
  border: 1px solid red;
}
span {
  border-top-color: blue;
}
h2.y {
  all: unset;
  border: 1px solid red;
}

```

## prints {"mode":"minify"}: code

```
.z{margin:2px 3px;display:block;top:2px}.z{all:unset;border:1px solid red}span{border-top-color:blue}h2.y{all:unset;border:1px solid red}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
.z{margin:2px 3px;display:block;top:2px}.z,h2.y{all:unset;border:1px solid red}span{border-top-color:blue}
```

## prints {"mode":"copy"}: code

```
.z{top:2px;display:block;margin:2px 3px}.z{all:unset;border:1px solid red}span{border-top-color:blue}h2.y{all:unset;border:1px solid red}
```
