## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] ident[17,21] whitespace[21,22] function[22,26|22,25] percentage[26,29|26,28]integer whitespace[29,30] number[30,31]integer whitespace[31,32] number[32,33]integer right-parenthesis[33,34] whitespace[34,35] ident[35,36] whitespace[36,37] ident[37,38] whitespace[38,39] ident[39,40] right-parenthesis[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,42] name="color" name[4,9] value[11,41]
      value: Function[11,41] name="oklch" name[11,16]
        value[0]: Ident[17,21] value="from"
        value[1]: Whitespace[21,22] value=" "
        value[2]: Function[22,34] name="lch" name[22,25]
          value[0]: Percentage[26,29] value=50 integer value[26,28]
          value[1]: Whitespace[29,30] value=" "
          value[2]: Number[30,31] value=0 integer value[30,31]
          value[3]: Whitespace[31,32] value=" "
          value[4]: Number[32,33] value=0 integer value[32,33]
        value[3]: Whitespace[34,35] value=" "
        value[4]: Ident[35,36] value="l"
        value[5]: Whitespace[36,37] value=" "
        value[6]: Ident[37,38] value="c"
        value[7]: Whitespace[38,39] value=" "
        value[8]: Ident[39,40] value="h"
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(from lch(50% 0 0) l c h);
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(from lch(50% 0 0) l c h)}
```

## prints {"mode":"copy"}: code

```
a { color: oklch(from lch(50% 0 0) l c h) }
```
