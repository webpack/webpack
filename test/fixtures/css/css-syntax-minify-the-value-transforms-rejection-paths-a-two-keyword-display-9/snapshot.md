## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] ident[10,16] whitespace[16,17] ident[17,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="display" name[2,9] value[10,22]
      value[0]: Ident[10,16] value="inline"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,22] value="table"
```

## prints {"mode":"beautify"}: code

```
a {
  display: inline table;
}

```

## prints {"mode":"minify"}: code

```
a{display:inline table}
```

## prints {"mode":"copy"}: code

```
a{display:inline table}
```
