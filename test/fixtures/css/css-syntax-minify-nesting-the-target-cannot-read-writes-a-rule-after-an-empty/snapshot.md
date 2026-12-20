## tokenizes: tokens

```
colon[0,1] ident[1,20] left-curly-bracket[20,21] right-curly-bracket[21,22] colon[22,23] ident[23,33] left-curly-bracket[33,34] ident[34,39] colon[39,40] ident[40,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules[0]: QualifiedRule[0,22] block[20,22]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,20] value="-webkit-full-screen"
  rules[1]: QualifiedRule[22,44] block[33,44]
    prelude[0]: Colon[22,23] value=":"
    prelude[1]: Ident[23,33] value="fullscreen"
    declarations: Declaration[34,43] name="color" name[34,39] value[40,43]
      value: Ident[40,43] value="red"
```

## prints {"mode":"beautify"}: code

```
:-webkit-full-screen {
}
:fullscreen {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:fullscreen{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
:-webkit-full-screen{color:red}:fullscreen{color:red}
```

## prints {"mode":"copy"}: code

```
:-webkit-full-screen{}:fullscreen{color:red}
```
