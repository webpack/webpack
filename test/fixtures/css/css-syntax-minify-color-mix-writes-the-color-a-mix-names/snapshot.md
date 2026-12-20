## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,24] comma[24,25] whitespace[25,26] function[26,30|26,29] dimension[30,36|30,33|33,36]integer whitespace[36,37] percentage[37,40|37,39]integer whitespace[40,41] percentage[41,44|41,43]integer right-parenthesis[44,45] whitespace[45,46] percentage[46,49|46,48]integer comma[49,50] whitespace[50,51] function[51,55|51,54] dimension[55,60|55,57|57,60]integer whitespace[60,61] percentage[61,64|61,63]integer whitespace[64,65] percentage[65,68|65,67]integer right-parenthesis[68,69] right-parenthesis[69,70] right-curly-bracket[70,71] end=71
```

## parses: tree

```
Stylesheet[0,71]
  rules: QualifiedRule[0,71] block[1,71]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,70] name="color" name[2,7] value[8,70]
      value: Function[8,70] name="color-mix" name[8,17]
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
        value[6]: Whitespace[45,46] value=" "
        value[7]: Percentage[46,49] value=25 integer value[46,48]
        value[8]: Comma[49,50] value=","
        value[9]: Whitespace[50,51] value=" "
        value[10]: Function[51,69] name="hsl" name[51,54]
          value[0]: Dimension[55,60] name="deg" value=30 integer name[57,60] value[55,57]
          value[1]: Whitespace[60,61] value=" "
          value[2]: Percentage[61,64] value=30 integer value[61,63]
          value[3]: Whitespace[64,65] value=" "
          value[4]: Percentage[65,68] value=40 integer value[65,67]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in hsl, hsl(120deg 10% 20%) 25%, hsl(30deg 30% 40%));
}

```

## prints {"mode":"minify"}: code

```
a{color:#706a43}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in hsl, hsl(120deg 10% 20%) 25%, hsl(30deg 30% 40%))}
```
