## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] whitespace[2,3] ident[3,7] whitespace[7,8] delim[8,9] whitespace[9,10] string[10,17|11,16] right-square-bracket[17,18] delim[18,19] ident[19,24] left-square-bracket[24,25] ident[25,33] right-square-bracket[33,34] whitespace[34,35] left-curly-bracket[35,36] whitespace[36,37] ident[37,40] colon[40,41] whitespace[41,42] number[42,43]integer semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[35,46]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,18] value="["
      value[0]: Whitespace[2,3] value=" "
      value[1]: Ident[3,7] value="type"
      value[2]: Whitespace[7,8] value=" "
      value[3]: Delim[8,9] value="="
      value[4]: Whitespace[9,10] value=" "
      value[5]: String[10,17] value="value" value[11,16]
    prelude[2]: Delim[18,19] value="."
    prelude[3]: Ident[19,24] value="class"
    prelude[4]: SimpleBlock[24,34] value="["
      value: Ident[25,33] value="data-val"
    prelude[5]: Whitespace[34,35] value=" "
    declarations: Declaration[37,43] name="top" name[37,40] value[42,43]
      value: Number[42,43] value=0 integer value[42,43]
```

## prints {"mode":"beautify"}: code

```
a[type = "value"].class[data-val] {
  top: 0;
}
```

## prints {"mode":"minify"}: code

```
a[type=value].class[data-val]{top:0}
```

## prints {"mode":"copy"}: code

```
a[ type = "value"].class[data-val] { top: 0; }
```
