## tokenizes: tokens

```
ident[0,1] delim[1,2] ident[2,7] hash[7,10|8,10]# left-square-bracket[10,11] whitespace[11,12] ident[12,16] whitespace[16,17] delim[17,18] whitespace[18,19] string[19,26|20,25] right-square-bracket[26,27] colon[27,28] colon[28,29] ident[29,35] whitespace[35,36] left-curly-bracket[36,37] whitespace[37,38] ident[38,41] colon[41,42] whitespace[42,43] number[43,44]integer semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[36,47]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Delim[1,2] value="."
    prelude[2]: Ident[2,7] value="class"
    prelude[3]: Hash[7,10] value="id" id name[8,10]
    prelude[4]: SimpleBlock[10,27] value="["
      value[0]: Whitespace[11,12] value=" "
      value[1]: Ident[12,16] value="type"
      value[2]: Whitespace[16,17] value=" "
      value[3]: Delim[17,18] value="="
      value[4]: Whitespace[18,19] value=" "
      value[5]: String[19,26] value="value" value[20,25]
    prelude[5]: Colon[27,28] value=":"
    prelude[6]: Colon[28,29] value=":"
    prelude[7]: Ident[29,35] value="before"
    prelude[8]: Whitespace[35,36] value=" "
    declarations: Declaration[38,44] name="top" name[38,41] value[43,44]
      value: Number[43,44] value=0 integer value[43,44]
```

## prints {"mode":"beautify"}: code

```
a.class#id[type = "value"]::before {
  top: 0;
}
```

## prints {"mode":"minify"}: code

```
a.class#id[type=value]:before{top:0}
```

## prints {"mode":"copy"}: code

```
a.class#id[ type = "value"]::before { top: 0; }
```
