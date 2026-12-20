## tokenizes: tokens

```
ident[0,1] whitespace[1,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,10] whitespace[10,11] colon[11,12] whitespace[12,13] ident[13,16] whitespace[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[3,18]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,3] value="  "
    declarations: Declaration[5,17] name="color" name[5,10] value[13,16]
      value: Ident[13,16] value="red"
```

## prints {"mode":"beautify"}: code

```
p {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
p{color:red}
```

## prints {"mode":"copy"}: code

```
p  { color : red }
```
