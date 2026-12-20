## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] dimension[16,26|16,23|23,26]number whitespace[26,27] percentage[27,30|27,29]integer whitespace[30,31] percentage[31,34|31,33]integer right-parenthesis[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,36] name="color" name[4,9] value[11,35]
      value: Function[11,35] name="hsla" name[11,15]
        value[0]: Dimension[16,26] name="rad" value=4.71239 name[23,26] value[16,23]
        value[1]: Whitespace[26,27] value=" "
        value[2]: Percentage[27,30] value=60 integer value[27,29]
        value[3]: Whitespace[30,31] value=" "
        value[4]: Percentage[31,34] value=70 integer value[31,33]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsla(4.71239rad 60% 70%);
}

```

## prints {"mode":"minify"}: code

```
a{color:hsla(4.71239rad 60% 70%)}
```

## prints {"mode":"copy"}: code

```
a { color: hsla(4.71239rad 60% 70%) }
```
