## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] at-keyword[12,18|13,18] whitespace[18,19] ident[19,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] ident[31,35] right-curly-bracket[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    rules: AtRule[12,36] name="media" name[13,18] block[24,36]
      prelude[0]: Whitespace[18,19] value=" "
      prelude[1]: Ident[19,24] value="print"
      declarations: Declaration[25,35] name="color" name[25,30] value[31,35]
        value: Ident[31,35] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  @media print {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
a{color:red;@media print{color:blue}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{color:red}@media print{a{color:blue}}
```

## prints {"mode":"copy"}: code

```
a{color:red;@media print{color:blue}}
```
