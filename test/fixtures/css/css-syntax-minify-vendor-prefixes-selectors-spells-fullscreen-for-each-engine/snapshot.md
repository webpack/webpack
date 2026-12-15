## tokenizes: tokens

```
colon[0,1] ident[1,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[11,22]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,11] value="fullscreen"
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
:fullscreen {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:fullscreen{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40","firefox 40"]}}: code

```
:-webkit-full-screen{color:red}:-moz-full-screen{color:red}:fullscreen{color:red}
```

## prints {"mode":"copy"}: code

```
:fullscreen{color:red}
```
