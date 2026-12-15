## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,16] whitespace[16,17] hash[17,24|18,24] whitespace[24,25] ident[25,26] whitespace[26,27] ident[27,28] whitespace[28,29] ident[29,30] right-parenthesis[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,31] name="color" name[2,7] value[8,31]
      value: Function[8,31] name="lch" name[8,11]
        value[0]: Ident[12,16] value="from"
        value[1]: Whitespace[16,17] value=" "
        value[2]: Hash[17,24] value="808080" name[18,24]
        value[3]: Whitespace[24,25] value=" "
        value[4]: Ident[25,26] value="l"
        value[5]: Whitespace[26,27] value=" "
        value[6]: Ident[27,28] value="c"
        value[7]: Whitespace[28,29] value=" "
        value[8]: Ident[29,30] value="h"
```

## prints {"mode":"beautify"}: code

```
a {
  color: lch(from #808080 l c h);
}

```

## prints {"mode":"minify"}: code

```
a{color:gray}
```

## prints {"mode":"copy"}: code

```
a{color:lch(from #808080 l c h)}
```
