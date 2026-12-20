## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,22] whitespace[22,23] ident[23,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="object-position" name[2,17] value[18,26]
      value[0]: Ident[18,22] value="left"
      value[1]: Whitespace[22,23] value=" "
      value[2]: Ident[23,26] value="top"
```

## prints {"mode":"beautify"}: code

```
a {
  object-position: left top;
}

```

## prints {"mode":"minify"}: code

```
a{object-position:0%0%}
```

## prints {"mode":"copy"}: code

```
a{object-position:left top}
```
