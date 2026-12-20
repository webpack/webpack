## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,19] colon[19,20] function[20,31|20,30] dimension[31,36|31,34|34,36]integer right-parenthesis[36,37] whitespace[37,38] function[38,44|38,43] number[44,46]number right-parenthesis[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[1,48]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,47] name="-webkit-transform" name[2,19] value[20,47]
      value[0]: Function[20,37] name="translateY" name[20,30]
        value: Dimension[31,36] name="px" value=-14 integer name[34,36] value[31,34]
      value[1]: Whitespace[37,38] value=" "
      value[2]: Function[38,47] name="scale" name[38,43]
        value: Number[44,46] value=0.8 value[44,46]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-transform: translateY(-14px) scale(0.8);
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-transform:translateY(-14px)scale(.8)}
```

## prints {"mode":"copy"}: code

```
a{-webkit-transform:translateY(-14px) scale(.8)}
```
