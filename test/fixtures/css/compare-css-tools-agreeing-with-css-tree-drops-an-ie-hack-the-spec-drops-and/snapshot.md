## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,8] colon[8,9] number[9,10]integer semicolon[10,11] semicolon[11,12] ident[12,20] colon[20,21] ident[21,27] semicolon[27,28] ident[28,39] colon[39,40] number[40,41]integer semicolon[41,42] ident[42,45] colon[45,46] number[46,47]integer semicolon[47,48] dimension[48,51|48,50|50,51]integer colon[51,52] number[52,53]integer semicolon[53,54] ident[54,57] colon[57,58] number[58,59]integer semicolon[59,60] ident[60,64] colon[64,65] number[65,66]integer right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: QualifiedRule[0,67] block[2,67]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[12,27] name="_display" name[12,20] value[21,27]
      value: Ident[21,27] value="inline"
    declarations[1]: Declaration[28,41] name="-webkit-box" name[28,39] value[40,41]
      value: Number[40,41] value=2 integer value[40,41]
    declarations[2]: Declaration[42,47] name="--v" name[42,45] value[46,47]
      value: Number[46,47] value=3 integer value[46,47]
    declarations[3]: Declaration[54,59] name="a" name[54,57] value[58,59]
      value: Number[58,59] value=5 integer value[58,59]
    declarations[4]: Declaration[60,66] name="-b" name[60,64] value[65,66]
      value: Number[65,66] value=6 integer value[65,66]
```

## parses: errors

```
warning[10,11]:missing-qualified-rule-block warning[53,54]:missing-qualified-rule-block
```

## prints {"mode":"beautify"}: code

```
.a {
  *zoom: 1;
  _display: inline;
  -webkit-box: 2;
  --v: 3;
  -1x:4;
  \61: 5;
  -\62: 6;
}

```

## prints {"mode":"minify"}: code

```
.a{*zoom:1;_display:inline;-webkit-box:2;--v:3;-1x:4;a:5;-b:6}
```

## prints {"mode":"copy"}: code

```
.a{*zoom:1;;_display:inline;-webkit-box:2;--v:3;-1x:4;\61:5;-\62:6}
```
