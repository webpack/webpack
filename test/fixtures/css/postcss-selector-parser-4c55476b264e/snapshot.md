## tokenizes: tokens

```
ident[0,1] whitespace[1,2] delim[2,3] whitespace[3,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[11,22]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Delim[2,3] value="+"
    prelude[3]: Whitespace[3,11] value="        "
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
p + {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
p+{color:red}
```

## prints {"mode":"copy"}: code

```
p +        {color:red}
```
