## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] number[9,10]integer whitespace[10,11] ident[11,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="margin" name[2,8] value[9,13]
      value[0]: Number[9,10] value=0 integer value[9,10]
      value[1]: Whitespace[10,11] value=" "
      value[2]: Ident[11,13] value="-a"
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 0 -a;
}

```

## prints {"mode":"minify"}: code

```
a{margin:0 -a}
```

## prints {"mode":"copy"}: code

```
a{margin:0 -a}
```
