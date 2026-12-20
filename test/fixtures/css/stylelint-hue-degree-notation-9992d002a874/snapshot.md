## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] ident[17,21] whitespace[21,22] function[22,26|22,25] dimension[26,32|26,29|29,32]integer whitespace[32,33] percentage[33,36|33,35]integer whitespace[36,37] percentage[37,40|37,39]integer right-parenthesis[40,41] whitespace[41,42] ident[42,43] whitespace[43,44] ident[44,45] whitespace[45,46] ident[46,47] right-parenthesis[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[2,50]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,49] name="color" name[4,9] value[11,48]
      value: Function[11,48] name="oklch" name[11,16]
        value[0]: Ident[17,21] value="from"
        value[1]: Whitespace[21,22] value=" "
        value[2]: Function[22,41] name="hsl" name[22,25]
          value[0]: Dimension[26,32] name="deg" value=270 integer name[29,32] value[26,29]
          value[1]: Whitespace[32,33] value=" "
          value[2]: Percentage[33,36] value=60 integer value[33,35]
          value[3]: Whitespace[36,37] value=" "
          value[4]: Percentage[37,40] value=50 integer value[37,39]
        value[3]: Whitespace[41,42] value=" "
        value[4]: Ident[42,43] value="l"
        value[5]: Whitespace[43,44] value=" "
        value[6]: Ident[44,45] value="c"
        value[7]: Whitespace[45,46] value=" "
        value[8]: Ident[46,47] value="h"
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(from hsl(270deg 60% 50%) l c h);
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(from hsl(270deg 60% 50%) l c h)}
```

## prints {"mode":"copy"}: code

```
a { color: oklch(from hsl(270deg 60% 50%) l c h) }
```
