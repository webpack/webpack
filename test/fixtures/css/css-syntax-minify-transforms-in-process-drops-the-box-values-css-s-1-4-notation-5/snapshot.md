## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] number[10,11]integer whitespace[11,12] number[12,13]integer right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="padding" name[2,9] value[10,13]
      value[0]: Number[10,11] value=0 integer value[10,11]
      value[1]: Whitespace[11,12] value=" "
      value[2]: Number[12,13] value=0 integer value[12,13]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: 0 0;
}

```

## prints {"mode":"minify"}: code

```
a{padding:0}
```

## prints {"mode":"copy"}: code

```
a{padding:0 0}
```
