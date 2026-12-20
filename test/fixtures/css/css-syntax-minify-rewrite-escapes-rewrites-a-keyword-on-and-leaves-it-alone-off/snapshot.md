## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] ident[10,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="display" name[2,9] value[10,18]
      value: Ident[10,18] value="BLOCK"
```

## prints {"mode":"beautify"}: code

```
a {
  display: BL\4f CK;
}

```

## prints {"mode":"minify"}: code

```
a{display:block}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"rewriteEscapes":false}}: code

```
a{display:BL\4f CK}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"rewriteEscapes":true}}: code

```
a{display:block}
```

## prints {"mode":"copy"}: code

```
a{display:BL\4f CK}
```
