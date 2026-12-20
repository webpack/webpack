## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,24] comma[24,25] hash[25,29|26,29]# whitespace[29,30] percentage[30,33|30,32]integer comma[33,34] function[34,38|34,37] number[38,41]integer whitespace[41,42] percentage[42,44|42,43]integer whitespace[44,45] percentage[45,48|45,47]integer right-parenthesis[48,49] right-parenthesis[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[1,51]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,50] name="color" name[2,7] value[8,50]
      value: Function[8,50] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,24] value="hsl"
        value[3]: Comma[24,25] value=","
        value[4]: Hash[25,29] value="ff0" id name[26,29]
        value[5]: Whitespace[29,30] value=" "
        value[6]: Percentage[30,33] value=12 integer value[30,32]
        value[7]: Comma[33,34] value=","
        value[8]: Function[34,49] name="hsl" name[34,37]
          value[0]: Number[38,41] value=280 integer value[38,41]
          value[1]: Whitespace[41,42] value=" "
          value[2]: Percentage[42,44] value=0 integer value[42,43]
          value[3]: Whitespace[44,45] value=" "
          value[4]: Percentage[45,48] value=50 integer value[45,47]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in hsl, #ff0 12%, hsl(280 0% 50%));
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in hsl,#ff0 12%,hsl(280 0% 50%))}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in hsl,#ff0 12%,hsl(280 0% 50%))}
```
