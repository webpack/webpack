## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] ident[7,11] semicolon[11,12] ident[12,23] colon[23,24] number[24,25]integer right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="font" name[2,6] value[7,11]
      value: Ident[7,11] value="menu"
    declarations[1]: Declaration[12,25] name="line-height" name[12,23] value[24,25]
      value: Number[24,25] value=2 integer value[24,25]
```

## prints {"mode":"beautify"}: code

```
a {
  font: menu;
  line-height: 2;
}

```

## prints {"mode":"minify"}: code

```
a{font:menu;line-height:2}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{font:menu;line-height:2}
```

## prints {"mode":"copy"}: code

```
a{font:menu;line-height:2}
```
