## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] ident[14,26] whitespace[26,27] number[27,29]number whitespace[29,30] number[30,32]number whitespace[32,33] number[33,35]number right-parenthesis[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,36] name="color" name[2,7] value[8,36]
      value: Function[8,36] name="color" name[8,13]
        value[0]: Ident[14,26] value="prophoto-rgb"
        value[1]: Whitespace[26,27] value=" "
        value[2]: Number[27,29] value=0.5 value[27,29]
        value[3]: Whitespace[29,30] value=" "
        value[4]: Number[30,32] value=0.2 value[30,32]
        value[5]: Whitespace[32,33] value=" "
        value[6]: Number[33,35] value=0.1 value[33,35]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color(prophoto-rgb 0.5 0.2 0.1);
}

```

## prints {"mode":"minify"}: code

```
a{color:color(prophoto-rgb .5 .2 .1)}
```

## prints {"mode":"copy"}: code

```
a{color:color(prophoto-rgb .5 .2 .1)}
```
