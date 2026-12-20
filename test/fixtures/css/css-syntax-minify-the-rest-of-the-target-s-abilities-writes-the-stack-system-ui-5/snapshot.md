## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] ident[7,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="font" name[2,6] value[7,11]
      value: Ident[7,11] value="menu"
```

## prints {"mode":"beautify"}: code

```
a {
  font: menu;
}

```

## prints {"mode":"minify"}: code

```
a{font:menu}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]}}: code

```
a{font:menu}
```

## prints {"mode":"copy"}: code

```
a{font:menu}
```
