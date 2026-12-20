## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,24] comma[24,25] function[25,29|25,28] number[29,32]integer whitespace[32,33] percentage[33,36|33,35]integer whitespace[36,37] percentage[37,40|37,39]integer right-parenthesis[40,41] comma[41,42] function[42,46|42,45] number[46,48]integer whitespace[48,49] percentage[49,52|49,51]integer whitespace[52,53] percentage[53,56|53,55]integer right-parenthesis[56,57] right-parenthesis[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: QualifiedRule[0,59] block[1,59]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,58] name="color" name[2,7] value[8,58]
      value: Function[8,58] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,24] value="hwb"
        value[3]: Comma[24,25] value=","
        value[4]: Function[25,41] name="hwb" name[25,28]
          value[0]: Number[29,32] value=200 integer value[29,32]
          value[1]: Whitespace[32,33] value=" "
          value[2]: Percentage[33,36] value=10 integer value[33,35]
          value[3]: Whitespace[36,37] value=" "
          value[4]: Percentage[37,40] value=20 integer value[37,39]
        value[5]: Comma[41,42] value=","
        value[6]: Function[42,57] name="hwb" name[42,45]
          value[0]: Number[46,48] value=20 integer value[46,48]
          value[1]: Whitespace[48,49] value=" "
          value[2]: Percentage[49,52] value=30 integer value[49,51]
          value[3]: Whitespace[52,53] value=" "
          value[4]: Percentage[53,56] value=40 integer value[53,55]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in hwb, hwb(200 10% 20%), hwb(20 30% 40%));
}

```

## prints {"mode":"minify"}: code

```
a{color:hwb(110 20% 30%)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in hwb,hwb(200 10% 20%),hwb(20 30% 40%))}
```
