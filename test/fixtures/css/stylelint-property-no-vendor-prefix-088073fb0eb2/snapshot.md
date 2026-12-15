## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] function[23,34|23,33] percentage[34,38|34,37]integer right-parenthesis[38,39] semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,39] name="-WEBKIT-tranSFoRM" name[4,21] value[23,39]
      value: Function[23,39] name="translateY" name[23,33]
        value: Percentage[34,38] value=-50 integer value[34,37]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-transform: translateY(-50%);
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-transform:translateY(-50%)}
```

## prints {"mode":"copy"}: code

```
a { -WEBKIT-tranSFoRM: translateY(-50%); }
```
