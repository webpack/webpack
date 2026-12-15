## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,16] whitespace[16,17] ident[17,26] whitespace[26,27] function[27,32|27,31] ident[32,33] whitespace[33,34] delim[34,35] whitespace[35,36] number[36,39]number right-parenthesis[39,40] whitespace[40,41] ident[41,42] whitespace[42,43] ident[43,44] right-parenthesis[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,45] name="color" name[2,7] value[8,45]
      value: Function[8,45] name="lch" name[8,11]
        value[0]: Ident[12,16] value="from"
        value[1]: Whitespace[16,17] value=" "
        value[2]: Ident[17,26] value="slateblue"
        value[3]: Whitespace[26,27] value=" "
        value[4]: Function[27,40] name="calc" name[27,31]
          value[0]: Ident[32,33] value="l"
          value[1]: Whitespace[33,34] value=" "
          value[2]: Delim[34,35] value="*"
          value[3]: Whitespace[35,36] value=" "
          value[4]: Number[36,39] value=1.1 value[36,39]
        value[5]: Whitespace[40,41] value=" "
        value[6]: Ident[41,42] value="c"
        value[7]: Whitespace[42,43] value=" "
        value[8]: Ident[43,44] value="h"
```

## prints {"mode":"beautify"}: code

```
a {
  color: lch(from slateblue calc(l * 1.1) c h);
}

```

## prints {"mode":"minify"}: code

```
a{color:lch(from #6a5acd calc(l*1.1) c h)}
```

## prints {"mode":"copy"}: code

```
a{color:lch(from slateblue calc(l * 1.1) c h)}
```
