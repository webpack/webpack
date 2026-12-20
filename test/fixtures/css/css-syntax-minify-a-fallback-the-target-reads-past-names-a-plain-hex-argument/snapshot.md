## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] ident[12,17] colon[17,18] function[18,29|18,28] hash[29,33|30,33]# comma[33,34] hash[34,38|35,38] right-parenthesis[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[1,40]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    declarations[1]: Declaration[12,39] name="color" name[12,17] value[18,39]
      value: Function[18,39] name="light-dark" name[18,28]
        value[0]: Hash[29,33] value="fff" id name[30,33]
        value[1]: Comma[33,34] value=","
        value[2]: Hash[34,38] value="000" name[35,38]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  color: light-dark(#fff, #000);
}

```

## prints {"mode":"minify"}: code

```
a{color:red;color:light-dark(#fff,#000)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{color:light-dark(#fff,#000)}
```

## prints {"mode":"copy"}: code

```
a{color:red;color:light-dark(#fff,#000)}
```
