## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] ident[10,15] semicolon[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,15] name="display" name[2,9] value[10,15]
      value: Ident[10,15] value="block"
    declarations[1]: Declaration[16,25] name="color" name[16,21] value[22,25]
      value: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  display: block;
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;display:block}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]},"transforms":{"reorderDeclarations":false}}: code

```
a{display:block;color:red}
```

## prints {"mode":"copy"}: code

```
a{display:block;color:red}
```
