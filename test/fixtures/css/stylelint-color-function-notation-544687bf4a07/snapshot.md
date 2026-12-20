## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] dimension[15,22|15,18|18,22]number whitespace[22,23] percentage[23,26|23,25]integer whitespace[26,27] percentage[27,30|27,29]integer right-parenthesis[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="color" name[4,9] value[11,31]
      value: Function[11,31] name="hsl" name[11,14]
        value[0]: Dimension[15,22] name="turn" value=0.75 name[18,22] value[15,18]
        value[1]: Whitespace[22,23] value=" "
        value[2]: Percentage[23,26] value=60 integer value[23,25]
        value[3]: Whitespace[26,27] value=" "
        value[4]: Percentage[27,30] value=70 integer value[27,29]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsl(0.75turn 60% 70%);
}

```

## prints {"mode":"minify"}: code

```
a{color:hsl(270deg 60% 70%)}
```

## prints {"mode":"copy"}: code

```
a { color: hsl(.75turn 60% 70%) }
```
