## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] string[6,14|7,13] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="--x" name[2,5] value[6,14]
      value: String[6,14] value="😀" value[7,13]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: "\1F600";
}

```

## prints {"mode":"minify"}: code

```
a{--x:"\1F600"}
```

## prints {"mode":"minify","declareCharset":true}: code

```
a{--x:"\1F600"}
```

## prints {"mode":"copy"}: code

```
a{--x:"\1F600"}
```
