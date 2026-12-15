## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] ident[9,14] colon[14,15] whitespace[15,16] ident[16,19] semicolon[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: AtRule[0,22] name="layer" name[1,6] block[7,22]
    prelude: Whitespace[6,7] value=" "
    declarations: Declaration[9,19] name="color" name[9,14] value[16,19]
      value: Ident[16,19] value="red"
```

## prints {"mode":"beautify"}: code

```
@layer {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
@layer{color:red}
```

## prints {"mode":"copy"}: code

```
@layer { color: red; }
```
