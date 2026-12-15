## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,24] comma[24,25] whitespace[25,26] function[26,30|26,29] dimension[30,36|30,33|33,36]integer whitespace[36,37] percentage[37,40|37,39]integer whitespace[40,41] percentage[41,44|41,43]integer right-parenthesis[44,45] comma[45,46] whitespace[46,47] function[47,51|47,50] dimension[51,56|51,53|53,56]integer whitespace[56,57] percentage[57,60|57,59]integer whitespace[60,61] percentage[61,64|61,63]integer right-parenthesis[64,65] right-parenthesis[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: QualifiedRule[0,67] block[1,67]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,66] name="color" name[2,7] value[8,66]
      value: Function[8,66] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,24] value="hsl"
        value[3]: Comma[24,25] value=","
        value[4]: Whitespace[25,26] value=" "
        value[5]: Function[26,45] name="hsl" name[26,29]
          value[0]: Dimension[30,36] name="deg" value=120 integer name[33,36] value[30,33]
          value[1]: Whitespace[36,37] value=" "
          value[2]: Percentage[37,40] value=10 integer value[37,39]
          value[3]: Whitespace[40,41] value=" "
          value[4]: Percentage[41,44] value=20 integer value[41,43]
        value[6]: Comma[45,46] value=","
        value[7]: Whitespace[46,47] value=" "
        value[8]: Function[47,65] name="hsl" name[47,50]
          value[0]: Dimension[51,56] name="deg" value=30 integer name[53,56] value[51,53]
          value[1]: Whitespace[56,57] value=" "
          value[2]: Percentage[57,60] value=30 integer value[57,59]
          value[3]: Whitespace[60,61] value=" "
          value[4]: Percentage[61,64] value=40 integer value[61,63]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in hsl, hsl(120deg 10% 20%), hsl(30deg 30% 40%));
}

```

## prints {"mode":"minify"}: code

```
a{color:#545c3d}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in hsl, hsl(120deg 10% 20%), hsl(30deg 30% 40%))}
```
