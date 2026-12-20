## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] whitespace[10,11] ident[11,15] semicolon[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="display" name[2,9] value[11,15]
      value: Ident[11,15] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  display: none;
}

```

## prints {"mode":"minify"}: code

```
a{display:none}
```

## prints {"mode":"copy"}: code

```
a{display: none;}
```
