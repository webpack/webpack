## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] ident[12,17] colon[17,18] function[18,29|18,28] ident[29,40] comma[40,41] hash[41,45|42,45] right-parenthesis[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[1,47]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    declarations[1]: Declaration[12,46] name="color" name[12,17] value[18,46]
      value: Function[18,46] name="light-dark" name[18,28]
        value[0]: Ident[29,40] value="transparent"
        value[1]: Comma[40,41] value=","
        value[2]: Hash[41,45] value="000" name[42,45]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  color: light-dark(transparent, #000);
}

```

## prints {"mode":"minify"}: code

```
a{color:red;color:light-dark(#0000,#000)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{color:red;color:light-dark(#0000,#000)}
```

## prints {"mode":"copy"}: code

```
a{color:red;color:light-dark(transparent,#000)}
```
