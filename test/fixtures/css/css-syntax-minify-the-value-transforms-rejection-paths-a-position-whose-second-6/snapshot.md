## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] percentage[18,21|18,20]integer whitespace[21,22] percentage[22,25|22,24]integer right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="object-position" name[2,17] value[18,25]
      value[0]: Percentage[18,21] value=25 integer value[18,20]
      value[1]: Whitespace[21,22] value=" "
      value[2]: Percentage[22,25] value=50 integer value[22,24]
```

## prints {"mode":"beautify"}: code

```
a {
  object-position: 25% 50%;
}

```

## prints {"mode":"minify"}: code

```
a{object-position:25%}
```

## prints {"mode":"copy"}: code

```
a{object-position:25% 50%}
```
