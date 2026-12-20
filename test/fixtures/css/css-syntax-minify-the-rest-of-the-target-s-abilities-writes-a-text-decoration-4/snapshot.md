## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,24] whitespace[24,25] ident[25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="text-decoration" name[2,17] value[18,28]
      value[0]: Ident[18,24] value="dotted"
      value[1]: Whitespace[24,25] value=" "
      value[2]: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration: dotted red;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:dotted red}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15"]}}: code

```
a{text-decoration:none;text-decoration-style:dotted;text-decoration-color:red}
```

## prints {"mode":"copy"}: code

```
a{text-decoration:dotted red}
```
