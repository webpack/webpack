## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] comment[15,26|17,24|15,17]/* dimension[26,32|26,29|29,32]integer whitespace[32,33] percentage[33,36|33,35]integer whitespace[36,37] percentage[37,40|37,39]integer right-parenthesis[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,42] name="color" name[4,9] value[11,41]
      value: Function[11,41] name="hsl" name[11,14]
        value[0]: Dimension[26,32] name="deg" value=270 integer name[29,32] value[26,29]
        value[1]: Whitespace[32,33] value=" "
        value[2]: Percentage[33,36] value=60 integer value[33,35]
        value[3]: Whitespace[36,37] value=" "
        value[4]: Percentage[37,40] value=50 integer value[37,39]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsl(/*comment*/ 270deg 60% 50%);
}

```

## prints {"mode":"minify"}: code

```
a{color:hsl(270deg 60% 50%)}
```

## prints {"mode":"copy"}: code

```
a { color: hsl(/*comment*/270deg 60% 50%) }
```
