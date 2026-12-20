## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] function[19,43|19,42] ident[43,46] comma[46,47] hash[47,56|48,56]# right-parenthesis[56,57] semicolon[57,58] ident[58,74] colon[74,75] function[75,91|75,90] ident[91,94] comma[94,95] hash[95,104|96,104]# right-parenthesis[104,105] right-curly-bracket[105,106] end=106
```

## parses: tree

```
Stylesheet[0,106]
  rules: QualifiedRule[0,106] block[1,106]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,57] name="background-image" name[2,18] value[19,57]
      value: Function[19,57] name="-webkit-linear-gradient" name[19,42]
        value[0]: Ident[43,46] value="red"
        value[1]: Comma[46,47] value=","
        value[2]: Hash[47,56] value="ffffff26" id name[48,56]
    declarations[1]: Declaration[58,105] name="background-image" name[58,74] value[75,105]
      value: Function[75,105] name="linear-gradient" name[75,90]
        value[0]: Ident[91,94] value="red"
        value[1]: Comma[94,95] value=","
        value[2]: Hash[95,104] value="ffffff26" id name[96,104]
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: -webkit-linear-gradient(red, #ffffff26);
  background-image: linear-gradient(red, #ffffff26);
}

```

## prints {"mode":"minify"}: code

```
a{background-image:-webkit-linear-gradient(red,#ffffff26);background-image:linear-gradient(red,#ffffff26)}
```

## prints {"mode":"minify","environment":{"browsers":["safari 9"]}}: code

```
a{background-image:-webkit-linear-gradient(red,#ffffff26);background-image:linear-gradient(red,rgba(255,255,255,.15))}
```

## prints {"mode":"copy"}: code

```
a{background-image:-webkit-linear-gradient(red,#ffffff26);background-image:linear-gradient(red,#ffffff26)}
```
