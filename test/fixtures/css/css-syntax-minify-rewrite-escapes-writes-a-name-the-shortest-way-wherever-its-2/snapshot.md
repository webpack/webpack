## tokenizes: tokens

```
delim[0,1] ident[1,5] left-curly-bracket[5,6] ident[6,9] colon[9,10] number[10,11]integer right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[5,12]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,5] value="b"
    declarations: Declaration[6,11] name="top" name[6,9] value[10,11]
      value: Number[10,11] value=0 integer value[10,11]
```

## prints {"mode":"beautify"}: code

```
.\62   {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
.b{top:0}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
.b{top:0}
```

## prints {"mode":"copy"}: code

```
.\62 {top:0}
```
