## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,19] colon[19,20] ident[20,28] whitespace[28,29] ident[29,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,37] name="background-repeat" name[2,19] value[20,37]
      value[0]: Ident[20,28] value="repeat-x"
      value[1]: Whitespace[28,29] value=" "
      value[2]: Ident[29,37] value="repeat-x"
```

## prints {"mode":"beautify"}: code

```
a {
  background-repeat: repeat-x repeat-x;
}

```

## prints {"mode":"minify"}: code

```
a{background-repeat:repeat-x repeat-x}
```

## prints {"mode":"copy"}: code

```
a{background-repeat:repeat-x repeat-x}
```
