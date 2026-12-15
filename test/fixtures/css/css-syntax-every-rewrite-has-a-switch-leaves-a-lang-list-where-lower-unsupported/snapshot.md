## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,7|2,6] ident[7,9] comma[9,10] ident[10,12] right-parenthesis[12,13] left-curly-bracket[13,14] ident[14,19] colon[19,20] ident[20,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[13,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,13] name="lang" name[2,6]
      value[0]: Ident[7,9] value="en"
      value[1]: Comma[9,10] value=","
      value[2]: Ident[10,12] value="fr"
    declarations: Declaration[14,23] name="color" name[14,19] value[20,23]
      value: Ident[20,23] value="red"
```

## prints {"mode":"beautify"}: code

```
a:lang(en,fr) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a:lang(en,fr){color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
a:is(:lang(en),:lang(fr)){color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]},"transforms":{"lowerUnsupported":false}}: code

```
a:lang(en,fr){color:red}
```

## prints {"mode":"minify","environment":{"browsers":["firefox 114"]}}: code

```
a:lang(en,fr){color:red}
```

## prints {"mode":"copy"}: code

```
a:lang(en,fr){color:red}
```
