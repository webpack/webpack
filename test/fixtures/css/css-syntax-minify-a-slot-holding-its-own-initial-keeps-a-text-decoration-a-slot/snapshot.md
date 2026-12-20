## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,22] whitespace[22,23] ident[23,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="text-decoration" name[2,17] value[18,28]
      value[0]: Ident[18,22] value="none"
      value[1]: Whitespace[22,23] value=" "
      value[2]: Ident[23,28] value="solid"
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration: none solid;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:none}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]}}: code

```
a{text-decoration:none;text-decoration-style:solid}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
a{text-decoration:none}
```

## prints {"mode":"copy"}: code

```
a{text-decoration:none solid}
```
