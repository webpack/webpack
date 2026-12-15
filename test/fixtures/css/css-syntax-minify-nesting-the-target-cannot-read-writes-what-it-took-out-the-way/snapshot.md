## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[10,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,10] value="autofill"
    declarations: Declaration[11,21] name="color" name[11,16] value[17,21]
      value: Ident[17,21] value="blue"
```

## prints {"mode":"beautify"}: code

```
a:autofill {
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
a:autofill{color:blue}
```

## prints {"mode":"copy"}: code

```
a:autofill{color:blue}
```
