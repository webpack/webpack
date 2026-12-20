## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] dimension[16,19|16,17|17,19]integer semicolon[19,20] ident[20,33] colon[33,34] dimension[34,37|34,35|35,37]integer whitespace[37,38] ident[38,43] whitespace[43,44] ident[44,47] semicolon[47,48] ident[48,74] colon[74,75] number[75,76]integer right-curly-bracket[76,77] end=77
```

## parses: tree

```
Stylesheet[0,77]
  rules: QualifiedRule[0,77] block[1,77]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="border-radius" name[2,15] value[16,19]
      value: Dimension[16,19] name="px" value=4 integer name[17,19] value[16,17]
    declarations[1]: Declaration[20,47] name="border-bottom" name[20,33] value[34,47]
      value[0]: Dimension[34,37] name="px" value=1 integer name[35,37] value[34,35]
      value[1]: Whitespace[37,38] value=" "
      value[2]: Ident[38,43] value="solid"
      value[3]: Whitespace[43,44] value=" "
      value[4]: Ident[44,47] value="red"
    declarations[2]: Declaration[48,76] name="border-bottom-right-radius" name[48,74] value[75,76]
      value: Number[75,76] value=0 integer value[75,76]
```

## prints {"mode":"beautify"}: code

```
a {
  border-radius: 4px;
  border-bottom: 1px solid red;
  border-bottom-right-radius: 0;
}

```

## prints {"mode":"minify"}: code

```
a{border-radius:4px 4px 0;border-bottom:1px solid red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{border-radius:4px 4px 0;border-bottom:1px solid red}
```

## prints {"mode":"copy"}: code

```
a{border-radius:4px;border-bottom:1px solid red;border-bottom-right-radius:0}
```
