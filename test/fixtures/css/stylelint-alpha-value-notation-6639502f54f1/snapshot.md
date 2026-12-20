## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] ident[15,19] whitespace[19,20] ident[20,24] whitespace[24,25] dimension[25,31|25,28|28,31]integer whitespace[31,32] percentage[32,35|32,34]integer whitespace[35,36] percentage[36,39|36,38]integer whitespace[39,40] delim[40,41] whitespace[41,42] number[42,45]number right-parenthesis[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[2,48]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,47] name="color" name[4,9] value[11,46]
      value: Function[11,46] name="hsl" name[11,14]
        value[0]: Ident[15,19] value="from"
        value[1]: Whitespace[19,20] value=" "
        value[2]: Ident[20,24] value="blue"
        value[3]: Whitespace[24,25] value=" "
        value[4]: Dimension[25,31] name="deg" value=198 integer name[28,31] value[25,28]
        value[5]: Whitespace[31,32] value=" "
        value[6]: Percentage[32,35] value=28 integer value[32,34]
        value[7]: Whitespace[35,36] value=" "
        value[8]: Percentage[36,39] value=50 integer value[36,38]
        value[9]: Whitespace[39,40] value=" "
        value[10]: Delim[40,41] value="/"
        value[11]: Whitespace[41,42] value=" "
        value[12]: Number[42,45] value=0.5 value[42,45]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsl(from blue 198deg 28% 50% / 0.5);
}

```

## prints {"mode":"minify"}: code

```
a{color:hsl(from blue 198deg 28% 50% / .5)}
```

## prints {"mode":"copy"}: code

```
a { color: hsl(from blue 198deg 28% 50% / .50) }
```
