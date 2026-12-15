## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,10] colon[10,11] whitespace[11,12] ident[12,17] whitespace[17,18] right-curly-bracket[18,19] whitespace[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,19] block[2,19]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,18] name="color" name[5,10] value[12,17]
      value: Ident[12,17] value="black"
```

## prints {"mode":"beautify"}: code

```
a {
  color: black;
}

```

## prints {"mode":"minify"}: code

```
a{color:#000}
```

## prints {"mode":"copy"}: code

```
a {
	color: black
}

```
