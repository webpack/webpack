## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,16] whitespace[16,17] ident[17,20] whitespace[20,21] function[21,26|21,25] ident[26,27] whitespace[27,28] delim[28,29] whitespace[29,30] dimension[30,33|30,31|31,33]integer right-parenthesis[33,34] whitespace[34,35] ident[35,36] whitespace[36,37] ident[37,38] right-parenthesis[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[1,40]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,39] name="color" name[2,7] value[8,39]
      value: Function[8,39] name="hsl" name[8,11]
        value[0]: Ident[12,16] value="from"
        value[1]: Whitespace[16,17] value=" "
        value[2]: Ident[17,20] value="red"
        value[3]: Whitespace[20,21] value=" "
        value[4]: Function[21,34] name="calc" name[21,25]
          value[0]: Ident[26,27] value="h"
          value[1]: Whitespace[27,28] value=" "
          value[2]: Delim[28,29] value="+"
          value[3]: Whitespace[29,30] value=" "
          value[4]: Dimension[30,33] name="px" value=1 integer name[31,33] value[30,31]
        value[5]: Whitespace[34,35] value=" "
        value[6]: Ident[35,36] value="s"
        value[7]: Whitespace[36,37] value=" "
        value[8]: Ident[37,38] value="l"
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsl(from red calc(h + 1px) s l);
}

```

## prints {"mode":"minify"}: code

```
a{color:hsl(from red calc(h + 1px) s l)}
```

## prints {"mode":"copy"}: code

```
a{color:hsl(from red calc(h + 1px) s l)}
```
