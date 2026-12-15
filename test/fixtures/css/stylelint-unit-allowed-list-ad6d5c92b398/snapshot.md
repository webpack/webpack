## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,15|12,13|13,15]integer whitespace[15,16] ident[16,21] whitespace[21,22] function[22,26|22,25] dimension[26,31|26,28|28,31]integer whitespace[31,32] percentage[32,34|32,33]integer whitespace[34,35] percentage[35,38|35,37]integer whitespace[38,39] delim[39,40] whitespace[40,41] percentage[41,44|41,43]integer right-parenthesis[44,45] semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[2,48]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,45] name="border" name[4,10] value[12,45]
      value[0]: Dimension[12,15] name="em" value=1 integer name[13,15] value[12,13]
      value[1]: Whitespace[15,16] value=" "
      value[2]: Ident[16,21] value="solid"
      value[3]: Whitespace[21,22] value=" "
      value[4]: Function[22,45] name="hsl" name[22,25]
        value[0]: Dimension[26,31] name="deg" value=20 integer name[28,31] value[26,28]
        value[1]: Whitespace[31,32] value=" "
        value[2]: Percentage[32,34] value=0 integer value[32,33]
        value[3]: Whitespace[34,35] value=" "
        value[4]: Percentage[35,38] value=20 integer value[35,37]
        value[5]: Whitespace[38,39] value=" "
        value[6]: Delim[39,40] value="/"
        value[7]: Whitespace[40,41] value=" "
        value[8]: Percentage[41,44] value=80 integer value[41,43]
```

## prints {"mode":"beautify"}: code

```
a {
  border: 1em solid hsl(20deg 0% 20% / 80%);
}

```

## prints {"mode":"minify"}: code

```
a{border:1em solid#333c}
```

## prints {"mode":"copy"}: code

```
a { border: 1em solid hsl(20deg 0% 20% / 80%); }
```
