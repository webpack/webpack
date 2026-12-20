## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,41] delim[41,42] right-square-bracket[42,43] left-curly-bracket[43,44] delim[44,45] whitespace[45,46] delim[46,47] ident[47,48] left-curly-bracket[48,49] ident[49,54] colon[54,55] ident[55,58] right-curly-bracket[58,59] right-curly-bracket[59,60] whitespace[60,61] left-square-bracket[61,62] delim[62,63] delim[63,64] ident[64,104] delim[104,105] right-square-bracket[105,106] left-curly-bracket[106,107] delim[107,108] whitespace[108,109] delim[109,110] ident[110,111] left-curly-bracket[111,112] ident[112,117] colon[117,118] ident[118,121] right-curly-bracket[121,122] right-curly-bracket[122,123] whitespace[123,124] end=124
```

## parses: tree

```
Stylesheet[0,124]
  rules[0]: QualifiedRule[0,60] block[43,60]
    prelude: SimpleBlock[0,43] value="["
      value[0]: Ident[1,41] value="aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
      value[1]: Delim[41,42] value="!"
    rules: QualifiedRule[44,59] block[48,59]
      prelude[0]: Delim[44,45] value="&"
      prelude[1]: Whitespace[45,46] value=" "
      prelude[2]: Delim[46,47] value="."
      prelude[3]: Ident[47,48] value="c"
      declarations: Declaration[49,58] name="color" name[49,54] value[55,58]
        value: Ident[55,58] value="red"
  rules[1]: QualifiedRule[61,123] block[106,123]
    prelude: SimpleBlock[61,106] value="["
      value[0]: Delim[62,63] value="-"
      value[1]: Delim[63,64] value="="
      value[2]: Ident[64,104] value="----------------------------------------"
      value[3]: Delim[104,105] value="!"
    rules: QualifiedRule[107,122] block[111,122]
      prelude[0]: Delim[107,108] value="&"
      prelude[1]: Whitespace[108,109] value=" "
      prelude[2]: Delim[109,110] value="."
      prelude[3]: Ident[110,111] value="c"
      declarations: Declaration[112,121] name="color" name[112,117] value[118,121]
        value: Ident[118,121] value="red"
```

## prints {"mode":"beautify"}: code

```
[aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa!] {
  & .c {
    color: red;
  }
}
[-=----------------------------------------!] {
  & .c {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
[aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa!]{& .c{color:red}}[-=----------------------------------------!]{& .c{color:red}}
```

## prints {"mode":"copy"}: code

```
[aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa!]{& .c{color:red}} [-=----------------------------------------!]{& .c{color:red}}

```
