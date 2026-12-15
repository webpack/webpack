## tokenizes: tokens

```
at-keyword[0,10|1,10] left-curly-bracket[10,11] ident[11,22] colon[22,23] string[23,29|24,28] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: AtRule[0,30] name="font-face" name[1,10] block[10,30]
    declarations: Declaration[11,29] name="font-family" name[11,22] value[23,29]
      value: String[23,29] value="name" value[24,28]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-family: "name";
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-family:name}
```

## prints {"mode":"copy"}: code

```
@font-face{font-family:"name"}
```
