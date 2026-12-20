## tokenizes: tokens

```
ident[0,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[18,29]
    prelude: Ident[0,18] value="--+\n\r0asd"
    declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
      value: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
\--\+\a \d \30 asd {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
\--\+\a\d 0asd{color:red}
```

## prints {"mode":"copy"}: code

```
\--\+\a \d \30 asd{color:red}
```
