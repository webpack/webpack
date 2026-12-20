## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] ident[14,18] whitespace[18,19] hash[19,26|20,26] whitespace[26,27] ident[27,28] whitespace[28,29] ident[29,30] whitespace[30,31] ident[31,32] right-parenthesis[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,33] name="color" name[2,7] value[8,33]
      value: Function[8,33] name="oklch" name[8,13]
        value[0]: Ident[14,18] value="from"
        value[1]: Whitespace[18,19] value=" "
        value[2]: Hash[19,26] value="808080" name[20,26]
        value[3]: Whitespace[26,27] value=" "
        value[4]: Ident[27,28] value="l"
        value[5]: Whitespace[28,29] value=" "
        value[6]: Ident[29,30] value="c"
        value[7]: Whitespace[30,31] value=" "
        value[8]: Ident[31,32] value="h"
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(from #808080 l c h);
}

```

## prints {"mode":"minify"}: code

```
a{color:gray}
```

## prints {"mode":"copy"}: code

```
a{color:oklch(from #808080 l c h)}
```
