## tokenizes: tokens

```
ident[0,4] left-curly-bracket[4,5] ident[5,8] colon[8,9] number[9,10]integer right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[4,11]
    prelude: Ident[0,4] value="a"
    declarations: Declaration[5,10] name="top" name[5,8] value[9,10]
      value: Number[9,10] value=0 integer value[9,10]
```

## prints {"mode":"beautify"}: code

```
\61   {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a{top:0}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
a{top:0}
```

## prints {"mode":"copy"}: code

```
\61 {top:0}
```
