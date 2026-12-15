## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,15] whitespace[15,16] number[16,17]integer right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="inset" name[2,7] value[8,17]
      value[0]: Ident[8,15] value="inherit"
      value[1]: Whitespace[15,16] value=" "
      value[2]: Number[16,17] value=0 integer value[16,17]
```

## prints {"mode":"beautify"}: code

```
a {
  inset: inherit 0;
}

```

## prints {"mode":"minify"}: code

```
a{inset:inherit 0}
```

## prints {"mode":"minify","environment":{"browsers":["edge 18"]}}: code

```
a{inset:inherit 0}
```

## prints {"mode":"copy"}: code

```
a{inset:inherit 0}
```
