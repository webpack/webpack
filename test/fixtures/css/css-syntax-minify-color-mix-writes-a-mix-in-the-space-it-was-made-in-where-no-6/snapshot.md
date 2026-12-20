## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] ident[14,18] whitespace[18,19] function[19,25|19,24] percentage[25,28|25,27]integer whitespace[28,29] number[29,31]number whitespace[31,32] number[32,34]integer right-parenthesis[34,35] whitespace[35,36] function[36,41|36,40] ident[41,42] whitespace[42,43] delim[43,44] whitespace[44,45] number[45,48]number right-parenthesis[48,49] whitespace[49,50] ident[50,51] whitespace[51,52] ident[52,53] right-parenthesis[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[1,55]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,54] name="color" name[2,7] value[8,54]
      value: Function[8,54] name="oklch" name[8,13]
        value[0]: Ident[14,18] value="from"
        value[1]: Whitespace[18,19] value=" "
        value[2]: Function[19,35] name="oklch" name[19,24]
          value[0]: Percentage[25,28] value=70 integer value[25,27]
          value[1]: Whitespace[28,29] value=" "
          value[2]: Number[29,31] value=0.3 value[29,31]
          value[3]: Whitespace[31,32] value=" "
          value[4]: Number[32,34] value=30 integer value[32,34]
        value[3]: Whitespace[35,36] value=" "
        value[4]: Function[36,49] name="calc" name[36,40]
          value[0]: Ident[41,42] value="l"
          value[1]: Whitespace[42,43] value=" "
          value[2]: Delim[43,44] value="*"
          value[3]: Whitespace[44,45] value=" "
          value[4]: Number[45,48] value=1.1 value[45,48]
        value[5]: Whitespace[49,50] value=" "
        value[6]: Ident[50,51] value="c"
        value[7]: Whitespace[51,52] value=" "
        value[8]: Ident[52,53] value="h"
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(from oklch(70% 0.3 30) calc(l * 1.1) c h);
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(.77 .3 30)}
```

## prints {"mode":"copy"}: code

```
a{color:oklch(from oklch(70% .3 30) calc(l * 1.1) c h)}
```
