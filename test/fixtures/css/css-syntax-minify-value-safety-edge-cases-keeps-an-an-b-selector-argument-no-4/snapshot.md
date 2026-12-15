## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,12|2,11] dimension[12,35|12,13|13,35]integer right-parenthesis[35,36] left-curly-bracket[36,37] ident[37,38] colon[38,39] ident[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[36,41]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,36] name="nth-child" name[2,11]
      value: Dimension[12,35] name="n-99999999999999999999" value=2 integer name[13,35] value[12,13]
    declarations: Declaration[37,40] name="b" name[37,38] value[39,40]
      value: Ident[39,40] value="c"
```

## prints {"mode":"beautify"}: code

```
a:nth-child(2n-99999999999999999999) {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a:nth-child(2n-99999999999999999999){b:c}
```

## prints {"mode":"copy"}: code

```
a:nth-child(2n-99999999999999999999){b:c}
```
