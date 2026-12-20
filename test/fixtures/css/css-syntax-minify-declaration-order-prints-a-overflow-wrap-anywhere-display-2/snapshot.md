## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] ident[10,15] semicolon[15,16] ident[16,29] colon[29,30] ident[30,38] semicolon[38,39] ident[39,49] colon[49,50] ident[50,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: QualifiedRule[0,57] block[1,57]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,15] name="display" name[2,9] value[10,15]
      value: Ident[10,15] value="block"
    declarations[1]: Declaration[16,38] name="overflow-wrap" name[16,29] value[30,38]
      value: Ident[30,38] value="anywhere"
    declarations[2]: Declaration[39,56] name="overflow-x" name[39,49] value[50,56]
      value: Ident[50,56] value="hidden"
```

## prints {"mode":"beautify"}: code

```
a {
  display: block;
  overflow-wrap: anywhere;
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
a{display:block;overflow-wrap:anywhere;overflow-x:hidden}
```
