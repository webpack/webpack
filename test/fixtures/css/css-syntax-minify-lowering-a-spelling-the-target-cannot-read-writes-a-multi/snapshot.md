## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] ident[10,16] whitespace[16,17] ident[17,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="display" name[2,9] value[10,21]
      value[0]: Ident[10,16] value="inline"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,21] value="flex"
```

## prints {"mode":"beautify"}: code

```
a {
  display: inline flex;
}

```

## prints {"mode":"minify"}: code

```
a{display:inline flex}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{display:inline-flex}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 114"]}}: code

```
a{display:inline-flex}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
a{display:inline flex}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 115"]}}: code

```
a{display:inline flex}
```

## prints {"mode":"copy"}: code

```
a{display:inline flex}
```
