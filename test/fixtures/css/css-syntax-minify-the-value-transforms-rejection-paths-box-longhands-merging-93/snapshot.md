## tokenizes: tokens

```
delim[0,1] ident[1,10] left-curly-bracket[10,11] ident[11,18] colon[18,19] ident[19,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[10,24]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,10] value="sm:-flex"
    declarations: Declaration[11,23] name="display" name[11,18] value[19,23]
      value: Ident[19,23] value="flex"
```

## prints {"mode":"beautify"}: code

```
.sm\:-flex {
  display: flex;
}

```

## prints {"mode":"minify"}: code

```
.sm\:-flex{display:flex}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120","firefox 120","safari 17"]}}: code

```
.sm\:-flex{display:flex}
```

## prints {"mode":"copy"}: code

```
.sm\:-flex{display:flex}
```
