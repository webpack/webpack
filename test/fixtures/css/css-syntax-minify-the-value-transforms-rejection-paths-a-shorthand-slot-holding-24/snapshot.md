## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,17] whitespace[17,18] ident[18,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="list-style" name[2,12] value[13,25]
      value[0]: Ident[13,17] value="disc"
      value[1]: Whitespace[17,18] value=" "
      value[2]: Ident[18,25] value="outside"
```

## prints {"mode":"beautify"}: code

```
a {
  list-style: disc outside;
}

```

## prints {"mode":"minify"}: code

```
a{list-style:disc}
```

## prints {"mode":"copy"}: code

```
a{list-style:disc outside}
```
