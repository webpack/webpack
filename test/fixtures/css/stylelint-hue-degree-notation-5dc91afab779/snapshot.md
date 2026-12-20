## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] comment[15,26|17,24|15,17]/* number[26,29]integer whitespace[29,30] percentage[30,33|30,32]integer whitespace[33,34] percentage[34,37|34,36]integer right-parenthesis[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,39] name="color" name[4,9] value[11,38]
      value: Function[11,38] name="hsl" name[11,14]
        value[0]: Number[26,29] value=120 integer value[26,29]
        value[1]: Whitespace[29,30] value=" "
        value[2]: Percentage[30,33] value=60 integer value[30,32]
        value[3]: Whitespace[33,34] value=" "
        value[4]: Percentage[34,37] value=70 integer value[34,36]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsl(/*comment*/ 120 60% 70%);
}

```

## prints {"mode":"minify"}: code

```
a{color:#85e085}
```

## prints {"mode":"copy"}: code

```
a { color: hsl(/*comment*/120 60% 70%) }
```
