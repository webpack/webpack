## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,10] colon[10,11] dimension[11,14|11,12|12,14]integer semicolon[14,15] ident[15,22] colon[22,23] function[23,27|23,26] ident[27,46] right-parenthesis[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[2,48]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,14] name="padding" name[3,10] value[11,14]
      value: Dimension[11,14] name="px" value=1 integer name[12,14] value[11,12]
    declarations[1]: Declaration[15,47] name="padding" name[15,22] value[23,47]
      value: Function[23,47] name="env" name[23,26]
        value: Ident[27,46] value="safe-area-inset-top"
```

## prints {"mode":"beautify"}: code

```
.a {
  padding: 1px;
  padding: env(safe-area-inset-top);
}

```

## prints {"mode":"minify"}: code

```
.a{padding:1px;padding:env(safe-area-inset-top)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{padding:env(safe-area-inset-top)}
```

## prints {"mode":"copy"}: code

```
.a{padding:1px;padding:env(safe-area-inset-top)}
```
