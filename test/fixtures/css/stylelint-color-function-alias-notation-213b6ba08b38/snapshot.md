## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] dimension[15,25|15,22|22,25]number whitespace[25,26] percentage[26,29|26,28]integer whitespace[29,30] percentage[30,33|30,32]integer right-parenthesis[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,35] name="color" name[4,9] value[11,34]
      value: Function[11,34] name="hsl" name[11,14]
        value[0]: Dimension[15,25] name="rad" value=4.71239 name[22,25] value[15,22]
        value[1]: Whitespace[25,26] value=" "
        value[2]: Percentage[26,29] value=60 integer value[26,28]
        value[3]: Whitespace[29,30] value=" "
        value[4]: Percentage[30,33] value=70 integer value[30,32]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsl(4.71239rad 60% 70%);
}

```

## prints {"mode":"minify"}: code

```
a{color:hsl(4.71239rad 60% 70%)}
```

## prints {"mode":"copy"}: code

```
a { color: hsl(4.71239rad 60% 70%) }
```
