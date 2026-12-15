## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] number[11,15]number semicolon[15,16] whitespace[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[2,18]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,15] name="width" name[4,9] value[11,15]
      value: Number[11,15] value=10000000000 value[11,15]
```

## prints {"mode":"beautify"}: code

```
a {
  width: 1e10;
}

```

## prints {"mode":"minify"}: code

```
a{width:1e10}
```

## prints {"mode":"copy"}: code

```
a { width: 1e10; }
```
