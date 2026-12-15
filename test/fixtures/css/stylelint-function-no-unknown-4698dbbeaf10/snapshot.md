## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] function[17,22|17,21] dimension[22,26|22,24|24,26]integer whitespace[26,27] percentage[27,30|27,29]integer whitespace[30,31] percentage[31,35|31,34]integer whitespace[35,36] percentage[36,40|36,39]integer right-parenthesis[40,41] semicolon[41,42] whitespace[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[2,44]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,41] name="offset-path" name[4,15] value[17,41]
      value: Function[17,41] name="xywh" name[17,21]
        value[0]: Dimension[22,26] name="px" value=20 integer name[24,26] value[22,24]
        value[1]: Whitespace[26,27] value=" "
        value[2]: Percentage[27,30] value=30 integer value[27,29]
        value[3]: Whitespace[30,31] value=" "
        value[4]: Percentage[31,35] value=150 integer value[31,34]
        value[5]: Whitespace[35,36] value=" "
        value[6]: Percentage[36,40] value=200 integer value[36,39]
```

## prints {"mode":"beautify"}: code

```
a {
  offset-path: xywh(20px 30% 150% 200%);
}

```

## prints {"mode":"minify"}: code

```
a{offset-path:xywh(20px 30%150%200%)}
```

## prints {"mode":"copy"}: code

```
a { offset-path: xywh(20px 30% 150% 200%); }
```
