## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] hash[8,12|9,12]# semicolon[12,13] ident[13,18] colon[18,19] function[19,30|19,29] ident[30,33] comma[33,34] ident[34,38] right-parenthesis[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[1,40]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,12] name="color" name[2,7] value[8,12]
      value: Hash[8,12] value="fff" id name[9,12]
    declarations[1]: Declaration[13,39] name="color" name[13,18] value[19,39]
      value: Function[19,39] name="light-dark" name[19,29]
        value[0]: Ident[30,33] value="red"
        value[1]: Comma[33,34] value=","
        value[2]: Ident[34,38] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: #fff;
  color: light-dark(red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{color:#fff;color:light-dark(red,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{color:light-dark(red,blue)}
```

## prints {"mode":"copy"}: code

```
a{color:#fff;color:light-dark(red,blue)}
```
