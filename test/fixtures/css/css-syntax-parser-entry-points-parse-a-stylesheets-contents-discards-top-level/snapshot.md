## tokenizes: tokens

```
cdo[0,4] whitespace[4,5] ident[5,6] left-curly-bracket[6,7] ident[7,8] colon[8,9] number[9,10]integer right-curly-bracket[10,11] whitespace[11,12] cdc[12,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[5,11] block[6,11]
    prelude: Ident[5,6] value="a"
    declarations: Declaration[7,10] name="x" name[7,8] value[9,10]
      value: Number[9,10] value=1 integer value[9,10]
```

## prints {"mode":"beautify"}: code

```
a {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
a{x:1}
```

## parses {"entry":"parseAStylesheetsContents"}: tree

```
QualifiedRule[5,11] block[6,11]
  prelude: Ident[5,6] value="a"
  declarations: Declaration[7,10] name="x" name[7,8] value[9,10]
    value: Number[9,10] value=1 integer value[9,10]
```

## prints {"mode":"copy"}: code

```
<!-- a{x:1} -->
```
