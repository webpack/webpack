## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] whitespace[9,10] colon[10,11] whitespace[11,12] ident[12,15] whitespace[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[2,17]
    prelude[0]: Ident[0,1] value="x"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,16] name="color" name[4,9] value[12,15]
      value: Ident[12,15] value="red"
```

## prints {"mode":"beautify"}: code

```
x {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
x{color:red}
```

## prints {"mode":"copy"}: code

```
x { color : red }
```
