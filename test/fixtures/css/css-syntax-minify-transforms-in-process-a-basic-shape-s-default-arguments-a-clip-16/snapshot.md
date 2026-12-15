## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,17|12,16] number[17,18]integer whitespace[18,19] dimension[19,22|19,20|20,22]integer whitespace[22,23] dimension[23,26|23,24|24,26]integer whitespace[26,27] dimension[27,30|27,28|28,30]integer whitespace[30,31] ident[31,36] whitespace[36,37] number[37,38]integer right-parenthesis[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[1,40]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,39] name="clip-path" name[2,11] value[12,39]
      value: Function[12,39] name="rect" name[12,16]
        value[0]: Number[17,18] value=0 integer value[17,18]
        value[1]: Whitespace[18,19] value=" "
        value[2]: Dimension[19,22] name="px" value=1 integer name[20,22] value[19,20]
        value[3]: Whitespace[22,23] value=" "
        value[4]: Dimension[23,26] name="px" value=2 integer name[24,26] value[23,24]
        value[5]: Whitespace[26,27] value=" "
        value[6]: Dimension[27,30] name="px" value=3 integer name[28,30] value[27,28]
        value[7]: Whitespace[30,31] value=" "
        value[8]: Ident[31,36] value="round"
        value[9]: Whitespace[36,37] value=" "
        value[10]: Number[37,38] value=0 integer value[37,38]
```

## prints {"mode":"beautify"}: code

```
a {
  clip-path: rect(0 1px 2px 3px round 0);
}

```

## prints {"mode":"minify"}: code

```
a{clip-path:rect(0 1px 2px 3px)}
```

## prints {"mode":"copy"}: code

```
a{clip-path:rect(0 1px 2px 3px round 0)}
```
