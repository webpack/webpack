## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] function[17,21|17,20] number[21,22]integer comma[22,23] number[23,24]integer comma[24,25] number[25,26]integer right-parenthesis[26,27] whitespace[27,28] function[28,38|28,37] percentage[38,41|38,40]integer right-parenthesis[41,42] right-parenthesis[42,43] semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[2,46]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,43] name="color" name[4,9] value[11,43]
      value: Function[11,43] name="color" name[11,16]
        value[0]: Function[17,27] name="rgb" name[17,20]
          value[0]: Number[21,22] value=0 integer value[21,22]
          value[1]: Comma[22,23] value=","
          value[2]: Number[23,24] value=0 integer value[23,24]
          value[3]: Comma[24,25] value=","
          value[4]: Number[25,26] value=0 integer value[25,26]
        value[1]: Whitespace[27,28] value=" "
        value[2]: Function[28,42] name="lightness" name[28,37]
          value: Percentage[38,41] value=50 integer value[38,40]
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
a { color: color(rgb(0,0,0) lightness(50%)); }
```
