## tokenizes: tokens

```
ident[0,5] colon[5,6] colon[6,7] ident[7,18] comma[18,19] colon[19,20] ident[20,30] left-curly-bracket[30,31] ident[31,36] colon[36,37] ident[37,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[30,41]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Colon[6,7] value=":"
    prelude[3]: Ident[7,18] value="placeholder"
    prelude[4]: Comma[18,19] value=","
    prelude[5]: Colon[19,20] value=":"
    prelude[6]: Ident[20,30] value="fullscreen"
    declarations: Declaration[31,40] name="color" name[31,36] value[37,40]
      value: Ident[37,40] value="red"
```

## prints {"mode":"beautify"}: code

```
input::placeholder,
:fullscreen {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:fullscreen,input::placeholder{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
input::-webkit-input-placeholder{color:red}:-webkit-full-screen{color:red}:fullscreen,input::placeholder{color:red}
```

## prints {"mode":"copy"}: code

```
input::placeholder,:fullscreen{color:red}
```
