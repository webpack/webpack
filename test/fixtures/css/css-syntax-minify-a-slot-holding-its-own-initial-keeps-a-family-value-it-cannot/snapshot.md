## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,17] whitespace[17,18] ident[18,25] whitespace[25,26] ident[26,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,30] name="list-style" name[2,12] value[13,30]
      value[0]: Ident[13,17] value="disc"
      value[1]: Whitespace[17,18] value=" "
      value[2]: Ident[18,25] value="outside"
      value[3]: Whitespace[25,26] value=" "
      value[4]: Ident[26,30] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  list-style: disc outside none;
}

```

## prints {"mode":"minify"}: code

```
a{list-style:disc none}
```

## prints {"mode":"copy"}: code

```
a{list-style:disc outside none}
```
