## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] number[12,13]integer whitespace[13,14] number[14,15]integer right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="animation" name[2,11] value[12,15]
      value[0]: Number[12,13] value=1 integer value[12,13]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Number[14,15] value=2 integer value[14,15]
```

## prints {"mode":"beautify"}: code

```
a {
  animation: 1 2;
}

```

## prints {"mode":"minify"}: code

```
a{animation:1 2}
```

## prints {"mode":"copy"}: code

```
a{animation:1 2}
```
