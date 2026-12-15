## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] dimension[15,25|15,22|22,25]number comma[25,26] whitespace[26,27] percentage[27,30|27,29]integer comma[30,31] whitespace[31,32] percentage[32,35|32,34]integer right-parenthesis[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,37] name="color" name[4,9] value[11,36]
      value: Function[11,36] name="hsl" name[11,14]
        value[0]: Dimension[15,25] name="rad" value=4.71239 name[22,25] value[15,22]
        value[1]: Comma[25,26] value=","
        value[2]: Whitespace[26,27] value=" "
        value[3]: Percentage[27,30] value=60 integer value[27,29]
        value[4]: Comma[30,31] value=","
        value[5]: Whitespace[31,32] value=" "
        value[6]: Percentage[32,35] value=70 integer value[32,34]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsl(4.71239rad, 60%, 70%);
}

```

## prints {"mode":"minify"}: code

```
a{color:hsl(4.71239rad,60%,70%)}
```

## prints {"mode":"copy"}: code

```
a { color: hsl(4.71239rad, 60%, 70%) }
```
