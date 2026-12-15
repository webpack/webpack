## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] function[17,21|17,20] number[21,22]integer comma[22,23] whitespace[23,24] number[24,25]integer comma[25,26] whitespace[26,27] number[27,28]integer right-parenthesis[28,29] whitespace[29,30] function[30,40|30,39] percentage[40,43|40,42]integer right-parenthesis[43,44] right-parenthesis[44,45] semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[2,48]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,45] name="color" name[4,9] value[11,45]
      value: Function[11,45] name="color" name[11,16]
        value[0]: Function[17,29] name="rgb" name[17,20]
          value[0]: Number[21,22] value=0 integer value[21,22]
          value[1]: Comma[22,23] value=","
          value[2]: Whitespace[23,24] value=" "
          value[3]: Number[24,25] value=0 integer value[24,25]
          value[4]: Comma[25,26] value=","
          value[5]: Whitespace[26,27] value=" "
          value[6]: Number[27,28] value=0 integer value[27,28]
        value[1]: Whitespace[29,30] value=" "
        value[2]: Function[30,44] name="lightness" name[30,39]
          value: Percentage[40,43] value=50 integer value[40,42]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color(rgb(0, 0, 0) lightness(50%));
}

```

## prints {"mode":"minify"}: code

```
a{color:color(#000 lightness(50%))}
```

## prints {"mode":"copy"}: code

```
a { color: color(rgb(0, 0, 0) lightness(50%)); }
```
