## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] number[8,9]integer whitespace[9,10] number[10,11]integer whitespace[11,12] number[12,13]integer right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="scale" name[2,7] value[8,13]
      value[0]: Number[8,9] value=2 integer value[8,9]
      value[1]: Whitespace[9,10] value=" "
      value[2]: Number[10,11] value=2 integer value[10,11]
      value[3]: Whitespace[11,12] value=" "
      value[4]: Number[12,13] value=3 integer value[12,13]
```

## prints {"mode":"beautify"}: code

```
a {
  scale: 2 2 3;
}

```

## prints {"mode":"minify"}: code

```
a{scale:2 2 3}
```

## prints {"mode":"copy"}: code

```
a{scale:2 2 3}
```
