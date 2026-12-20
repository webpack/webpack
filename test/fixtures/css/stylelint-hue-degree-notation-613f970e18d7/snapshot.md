## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] ident[15,19] whitespace[19,20] ident[20,23] whitespace[23,24] number[24,27]integer whitespace[27,28] percentage[28,31|28,30]integer whitespace[31,32] percentage[32,35|32,34]integer right-parenthesis[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,37] name="color" name[4,9] value[11,36]
      value: Function[11,36] name="hsl" name[11,14]
        value[0]: Ident[15,19] value="from"
        value[1]: Whitespace[19,20] value=" "
        value[2]: Ident[20,23] value="red"
        value[3]: Whitespace[23,24] value=" "
        value[4]: Number[24,27] value=270 integer value[24,27]
        value[5]: Whitespace[27,28] value=" "
        value[6]: Percentage[28,31] value=60 integer value[28,30]
        value[7]: Whitespace[31,32] value=" "
        value[8]: Percentage[32,35] value=50 integer value[32,34]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsl(from red 270 60% 50%);
}

```

## prints {"mode":"minify"}: code

```
a{color:hsl(from red 270 60% 50%)}
```

## prints {"mode":"copy"}: code

```
a { color: hsl(from red 270 60% 50%) }
```
