## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,24] comma[24,25] function[25,29|25,28] number[29,32]integer whitespace[32,33] percentage[33,36|33,35]integer whitespace[36,37] percentage[37,40|37,39]integer right-parenthesis[40,41] whitespace[41,42] percentage[42,45|42,44]integer comma[45,46] function[46,50|46,49] number[50,52]integer whitespace[52,53] percentage[53,56|53,55]integer whitespace[56,57] percentage[57,60|57,59]integer right-parenthesis[60,61] right-parenthesis[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: QualifiedRule[0,63] block[1,63]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,62] name="color" name[2,7] value[8,62]
      value: Function[8,62] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,24] value="hsl"
        value[3]: Comma[24,25] value=","
        value[4]: Function[25,41] name="hsl" name[25,28]
          value[0]: Number[29,32] value=350 integer value[29,32]
          value[1]: Whitespace[32,33] value=" "
          value[2]: Percentage[33,36] value=50 integer value[33,35]
          value[3]: Whitespace[36,37] value=" "
          value[4]: Percentage[37,40] value=40 integer value[37,39]
        value[5]: Whitespace[41,42] value=" "
        value[6]: Percentage[42,45] value=30 integer value[42,44]
        value[7]: Comma[45,46] value=","
        value[8]: Function[46,61] name="hsl" name[46,49]
          value[0]: Number[50,52] value=10 integer value[50,52]
          value[1]: Whitespace[52,53] value=" "
          value[2]: Percentage[53,56] value=50 integer value[53,55]
          value[3]: Whitespace[56,57] value=" "
          value[4]: Percentage[57,60] value=40 integer value[57,59]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in hsl, hsl(350 50% 40%) 30%, hsl(10 50% 40%));
}

```

## prints {"mode":"minify"}: code

```
a{color:#993a33}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in hsl,hsl(350 50% 40%) 30%,hsl(10 50% 40%))}
```
