## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] ident[14,21] whitespace[21,22] number[22,24]number whitespace[24,25] number[25,27]number whitespace[27,28] number[28,30]number right-parenthesis[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,31] name="color" name[2,7] value[8,31]
      value: Function[8,31] name="color" name[8,13]
        value[0]: Ident[14,21] value="a98-rgb"
        value[1]: Whitespace[21,22] value=" "
        value[2]: Number[22,24] value=0.5 value[22,24]
        value[3]: Whitespace[24,25] value=" "
        value[4]: Number[25,27] value=0.2 value[25,27]
        value[5]: Whitespace[27,28] value=" "
        value[6]: Number[28,30] value=0.1 value[28,30]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color(a98-rgb 0.5 0.2 0.1);
}

```

## prints {"mode":"minify"}: code

```
a{color:color(a98-rgb .5 .2 .1)}
```

## prints {"mode":"copy"}: code

```
a{color:color(a98-rgb .5 .2 .1)}
```
