## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] number[13,14]integer whitespace[14,15] number[15,16]integer whitespace[16,17] ident[17,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="box-shadow" name[2,12] value[13,20]
      value[0]: Number[13,14] value=0 integer value[13,14]
      value[1]: Whitespace[14,15] value=" "
      value[2]: Number[15,16] value=0 integer value[15,16]
      value[3]: Whitespace[16,17] value=" "
      value[4]: Ident[17,20] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  box-shadow: 0 0 red;
}

```

## prints {"mode":"minify"}: code

```
a{box-shadow:0 0 red}
```

## prints {"mode":"copy"}: code

```
a{box-shadow:0 0 red}
```
