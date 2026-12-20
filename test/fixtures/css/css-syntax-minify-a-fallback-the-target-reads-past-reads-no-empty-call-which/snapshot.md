## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] ident[12,17] colon[17,18] function[18,29|18,28] right-parenthesis[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    declarations[1]: Declaration[12,30] name="color" name[12,17] value[18,30]
      value: Function[18,30] name="light-dark" name[18,28]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  color: light-dark();
}

```

## prints {"mode":"minify"}: code

```
a{color:red;color:light-dark()}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{color:red;color:light-dark()}
```

## prints {"mode":"copy"}: code

```
a{color:red;color:light-dark()}
```
