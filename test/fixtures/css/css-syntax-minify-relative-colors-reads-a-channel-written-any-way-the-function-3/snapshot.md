## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] ident[14,18] whitespace[18,19] function[19,25|19,24] percentage[25,28|25,27]integer whitespace[28,29] number[29,31]number whitespace[31,32] number[32,34]integer right-parenthesis[34,35] whitespace[35,36] ident[36,37] whitespace[37,38] ident[38,39] whitespace[39,40] function[40,45|40,44] ident[45,46] delim[46,47] number[47,48]integer right-parenthesis[48,49] right-parenthesis[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[1,51]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,50] name="color" name[2,7] value[8,50]
      value: Function[8,50] name="oklch" name[8,13]
        value[0]: Ident[14,18] value="from"
        value[1]: Whitespace[18,19] value=" "
        value[2]: Function[19,35] name="oklch" name[19,24]
          value[0]: Percentage[25,28] value=70 integer value[25,27]
          value[1]: Whitespace[28,29] value=" "
          value[2]: Number[29,31] value=0.3 value[29,31]
          value[3]: Whitespace[31,32] value=" "
          value[4]: Number[32,34] value=30 integer value[32,34]
        value[3]: Whitespace[35,36] value=" "
        value[4]: Ident[36,37] value="l"
        value[5]: Whitespace[37,38] value=" "
        value[6]: Ident[38,39] value="c"
        value[7]: Whitespace[39,40] value=" "
        value[8]: Function[40,49] name="calc" name[40,44]
          value[0]: Ident[45,46] value="h"
          value[1]: Delim[46,47] value="*"
          value[2]: Number[47,48] value=2 integer value[47,48]
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(from oklch(70% 0.3 30) l c calc(h*2));
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(.7 .3 60)}
```

## prints {"mode":"copy"}: code

```
a{color:oklch(from oklch(70% .3 30) l c calc(h*2))}
```
