## tokenizes: tokens

```
at-keyword[0,10|1,10] left-curly-bracket[10,11] ident[11,22] colon[22,23] ident[23,24] semicolon[24,25] ident[25,28] colon[28,29] url[29,35|33,34] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,36] name="font-face" name[1,10] block[10,36]
    declarations[0]: Declaration[11,24] name="font-family" name[11,22] value[23,24]
      value: Ident[23,24] value="x"
    declarations[1]: Declaration[25,35] name="src" name[25,28] value[29,35]
      value: Url[29,35] value="y" value[33,34]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-family: x;
  src: url(y);
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-family:x;src:url(y)}
```

## prints {"visit":true}: visits

```
AtRule(font-face)[0,36] Declaration(font-family)[11,24] Ident[23,24] /Ident /Declaration Declaration(src)[25,35] Url[29,35] /Url /Declaration /AtRule
```

## prints {"mode":"copy"}: code

```
@font-face{font-family:x;src:url(y)}
```

## prints {"visit":{"types":["Declaration"],"fields":["name"]}}: visits

```
Declaration[11,24] name="font-family"
/Declaration
Declaration[25,35] name="src"
/Declaration
```
