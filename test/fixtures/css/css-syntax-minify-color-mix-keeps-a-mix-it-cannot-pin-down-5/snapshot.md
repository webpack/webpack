## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,26] comma[26,27] whitespace[27,28] ident[28,31] whitespace[31,32] percentage[32,35|32,34]integer comma[35,36] whitespace[36,37] ident[37,41] right-parenthesis[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[1,43]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,42] name="color" name[2,7] value[8,42]
      value: Function[8,42] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,26] value="oklch"
        value[3]: Comma[26,27] value=","
        value[4]: Whitespace[27,28] value=" "
        value[5]: Ident[28,31] value="red"
        value[6]: Whitespace[31,32] value=" "
        value[7]: Percentage[32,35] value=37 integer value[32,34]
        value[8]: Comma[35,36] value=","
        value[9]: Whitespace[36,37] value=" "
        value[10]: Ident[37,41] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in oklch, red 37%, blue);
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in oklch,red 37%,blue)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in oklch, red 37%, blue)}
```
