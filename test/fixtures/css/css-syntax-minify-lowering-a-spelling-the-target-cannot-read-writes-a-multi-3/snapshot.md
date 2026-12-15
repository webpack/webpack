## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] ident[10,15] whitespace[15,16] ident[16,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="display" name[2,9] value[10,20]
      value[0]: Ident[10,15] value="block"
      value[1]: Whitespace[15,16] value=" "
      value[2]: Ident[16,20] value="ruby"
```

## prints {"mode":"beautify"}: code

```
a {
  display: block ruby;
}

```

## prints {"mode":"minify"}: code

```
a{display:block ruby}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{display:block ruby}
```

## prints {"mode":"copy"}: code

```
a{display:block ruby}
```
