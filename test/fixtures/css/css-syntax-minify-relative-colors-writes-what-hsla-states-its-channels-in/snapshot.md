## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] ident[13,17] whitespace[17,18] hash[18,25|19,25] whitespace[25,26] ident[26,27] whitespace[27,28] ident[28,29] whitespace[29,30] ident[30,31] right-parenthesis[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="color" name[2,7] value[8,32]
      value: Function[8,32] name="hsla" name[8,12]
        value[0]: Ident[13,17] value="from"
        value[1]: Whitespace[17,18] value=" "
        value[2]: Hash[18,25] value="808080" name[19,25]
        value[3]: Whitespace[25,26] value=" "
        value[4]: Ident[26,27] value="h"
        value[5]: Whitespace[27,28] value=" "
        value[6]: Ident[28,29] value="s"
        value[7]: Whitespace[29,30] value=" "
        value[8]: Ident[30,31] value="l"
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsla(from #808080 h s l);
}

```

## prints {"mode":"minify"}: code

```
a{color:gray}
```

## prints {"mode":"copy"}: code

```
a{color:hsla(from #808080 h s l)}
```
