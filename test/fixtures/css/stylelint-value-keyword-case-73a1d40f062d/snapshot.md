## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,18] colon[18,19] whitespace[19,20] ident[20,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,38] name="text-rendering" name[4,18] value[20,38]
      value: Ident[20,38] value="OPTIMIZELEGIBILITY"
```

## prints {"mode":"beautify"}: code

```
a {
  text-rendering: optimizelegibility;
}

```

## prints {"mode":"minify"}: code

```
a{text-rendering:optimizelegibility}
```

## prints {"mode":"copy"}: code

```
a { text-rendering: OPTIMIZELEGIBILITY; }
```
