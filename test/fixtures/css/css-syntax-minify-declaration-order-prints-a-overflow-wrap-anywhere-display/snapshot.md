## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] ident[16,24] semicolon[24,25] ident[25,32] colon[32,33] ident[33,38] semicolon[38,39] ident[39,49] colon[49,50] ident[50,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: QualifiedRule[0,57] block[1,57]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,24] name="overflow-wrap" name[2,15] value[16,24]
      value: Ident[16,24] value="anywhere"
    declarations[1]: Declaration[25,38] name="display" name[25,32] value[33,38]
      value: Ident[33,38] value="block"
    declarations[2]: Declaration[39,56] name="overflow-x" name[39,49] value[50,56]
      value: Ident[50,56] value="hidden"
```

## prints {"mode":"beautify"}: code

```
a {
  overflow-wrap: anywhere;
  display: block;
  overflow-x: hidden;
}

```

## prints {"mode":"minify"}: code

```
a{display:block;overflow-wrap:anywhere;overflow-x:hidden}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{display:block;overflow-wrap:anywhere;overflow-x:hidden}
```

## prints {"mode":"copy"}: code

```
a{overflow-wrap:anywhere;display:block;overflow-x:hidden}
```
