## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] ident[10,21] semicolon[21,22] ident[22,29] colon[29,30] ident[30,42] semicolon[42,43] ident[43,50] colon[50,51] ident[51,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[1,56]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,21] name="display" name[2,9] value[10,21]
      value: Ident[10,21] value="-webkit-box"
    declarations[1]: Declaration[22,42] name="display" name[22,29] value[30,42]
      value: Ident[30,42] value="-webkit-flex"
    declarations[2]: Declaration[43,55] name="display" name[43,50] value[51,55]
      value: Ident[51,55] value="flex"
```

## prints {"mode":"beautify"}: code

```
a {
  display: -webkit-box;
  display: -webkit-flex;
  display: flex;
}

```

## prints {"mode":"minify"}: code

```
a{display:-webkit-box;display:-webkit-flex;display:flex}
```

## prints {"environment":{"browsers":["chrome 130"]},"mode":"minify"}: code

```
a{display:flex}
```

## prints {"mode":"copy"}: code

```
a{display:-webkit-box;display:-webkit-flex;display:flex}
```
