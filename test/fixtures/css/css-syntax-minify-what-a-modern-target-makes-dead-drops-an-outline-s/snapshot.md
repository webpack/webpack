## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] ident[10,14] whitespace[14,15] ident[15,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="outline" name[2,9] value[10,27]
      value[0]: Ident[10,14] value="auto"
      value[1]: Whitespace[14,15] value=" "
      value[2]: Ident[15,27] value="currentcolor"
```

## prints {"mode":"beautify"}: code

```
a {
  outline: auto currentcolor;
}

```

## prints {"mode":"minify"}: code

```
a{outline:auto currentcolor}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 140","firefox 140","safari 26.2"]}}: code

```
a{outline:auto currentcolor}
```

## prints {"mode":"copy"}: code

```
a{outline:auto currentcolor}
```
