## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,14] semicolon[14,15] whitespace[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[2,17]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,14] name="font" name[4,8] value[10,14]
      value: Ident[10,14] value="menu"
```

## prints {"mode":"beautify"}: code

```
a {
  font: menu;
}

```

## prints {"mode":"minify"}: code

```
a{font:menu}
```

## prints {"mode":"copy"}: code

```
a { font: menu; }
```
