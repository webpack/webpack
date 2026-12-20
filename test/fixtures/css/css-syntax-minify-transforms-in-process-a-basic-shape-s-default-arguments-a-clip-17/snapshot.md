## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,17|12,16] number[17,18]integer whitespace[18,19] number[19,20]integer whitespace[20,21] dimension[21,24|21,22|22,24]integer whitespace[24,25] dimension[25,28|25,26|26,28]integer whitespace[28,29] ident[29,34] whitespace[34,35] dimension[35,38|35,36|36,38]integer whitespace[38,39] dimension[39,42|39,40|40,42]integer right-parenthesis[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[1,44]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,43] name="clip-path" name[2,11] value[12,43]
      value: Function[12,43] name="xywh" name[12,16]
        value[0]: Number[17,18] value=0 integer value[17,18]
        value[1]: Whitespace[18,19] value=" "
        value[2]: Number[19,20] value=0 integer value[19,20]
        value[3]: Whitespace[20,21] value=" "
        value[4]: Dimension[21,24] name="px" value=1 integer name[22,24] value[21,22]
        value[5]: Whitespace[24,25] value=" "
        value[6]: Dimension[25,28] name="px" value=2 integer name[26,28] value[25,26]
        value[7]: Whitespace[28,29] value=" "
        value[8]: Ident[29,34] value="round"
        value[9]: Whitespace[34,35] value=" "
        value[10]: Dimension[35,38] name="px" value=3 integer name[36,38] value[35,36]
        value[11]: Whitespace[38,39] value=" "
        value[12]: Dimension[39,42] name="px" value=3 integer name[40,42] value[39,40]
```

## prints {"mode":"beautify"}: code

```
a {
  clip-path: xywh(0 0 1px 2px round 3px 3px);
}

```

## prints {"mode":"minify"}: code

```
a{clip-path:xywh(0 0 1px 2px round 3px)}
```

## prints {"mode":"copy"}: code

```
a{clip-path:xywh(0 0 1px 2px round 3px 3px)}
```
