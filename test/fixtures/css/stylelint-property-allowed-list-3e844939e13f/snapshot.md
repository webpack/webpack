## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] ident[13,16] semicolon[16,17] whitespace[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[2,19]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,16] name="--color" name[4,11] value[13,16]
      value: Ident[13,16] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  --color: red;
}

```

## prints {"mode":"minify"}: code

```
a{--color:red}
```

## prints {"mode":"copy"}: code

```
a { --color: red; }
```
