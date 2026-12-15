## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] ident[12,19] colon[19,20] ident[20,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    declarations[1]: Declaration[12,25] name="display" name[12,19] value[20,25]
      value: Ident[20,25] value="block"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  display: block;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;display:block}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{color:red;display:block}
```

## prints {"mode":"copy"}: code

```
a{color:red;display:block}
```
