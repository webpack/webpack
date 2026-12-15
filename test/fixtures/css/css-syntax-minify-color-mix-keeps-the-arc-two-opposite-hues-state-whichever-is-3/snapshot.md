## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,24] comma[24,25] function[25,29|25,28] number[29,32]integer whitespace[32,33] percentage[33,36|33,35]integer whitespace[36,37] percentage[37,40|37,39]integer right-parenthesis[40,41] comma[41,42] function[42,46|42,45] number[46,50]number whitespace[50,51] percentage[51,54|51,53]integer whitespace[54,55] percentage[55,58|55,57]integer right-parenthesis[58,59] right-parenthesis[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: QualifiedRule[0,61] block[1,61]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,60] name="color" name[2,7] value[8,60]
      value: Function[8,60] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,24] value="hsl"
        value[3]: Comma[24,25] value=","
        value[4]: Function[25,41] name="hsl" name[25,28]
          value[0]: Number[29,32] value=200 integer value[29,32]
          value[1]: Whitespace[32,33] value=" "
          value[2]: Percentage[33,36] value=50 integer value[33,35]
          value[3]: Whitespace[36,37] value=" "
          value[4]: Percentage[37,40] value=40 integer value[37,39]
        value[5]: Comma[41,42] value=","
        value[6]: Function[42,59] name="hsl" name[42,45]
          value[0]: Number[46,50] value=19.5 value[46,50]
          value[1]: Whitespace[50,51] value=" "
          value[2]: Percentage[51,54] value=50 integer value[51,53]
          value[3]: Whitespace[54,55] value=" "
          value[4]: Percentage[55,58] value=40 integer value[55,57]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in hsl, hsl(200 50% 40%), hsl(19.5 50% 40%));
}

```

## prints {"mode":"minify"}: code

```
a{color:#839}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in hsl,hsl(200 50% 40%),hsl(19.5 50% 40%))}
```
