## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] dimension[15,21|15,18|18,21]integer whitespace[21,22] percentage[22,25|22,24]integer whitespace[25,26] percentage[26,29|26,28]integer whitespace[29,30] delim[30,31] whitespace[31,32] percentage[32,35|32,34]integer right-parenthesis[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,37] name="color" name[4,9] value[11,36]
      value: Function[11,36] name="hsl" name[11,14]
        value[0]: Dimension[15,21] name="deg" value=170 integer name[18,21] value[15,18]
        value[1]: Whitespace[21,22] value=" "
        value[2]: Percentage[22,25] value=60 integer value[22,24]
        value[3]: Whitespace[25,26] value=" "
        value[4]: Percentage[26,29] value=50 integer value[26,28]
        value[5]: Whitespace[29,30] value=" "
        value[6]: Delim[30,31] value="/"
        value[7]: Whitespace[31,32] value=" "
        value[8]: Percentage[32,35] value=15 integer value[32,34]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsl(170deg 60% 50% / 15%);
}

```

## prints {"mode":"minify"}: code

```
a{color:hsl(170deg 60% 50% / 15%)}
```

## prints {"mode":"copy"}: code

```
a { color: hsl(170deg 60% 50% / 15%) }
```
