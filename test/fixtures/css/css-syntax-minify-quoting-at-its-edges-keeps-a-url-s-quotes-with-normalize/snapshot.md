## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,17|13,16] string[17,22|18,21] right-parenthesis[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="background" name[2,12] value[13,23]
      value: Function[13,23] name="url" name[13,16]
        value: String[17,22] value="a b" value[18,21]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url("a b");
}

```

## prints {"mode":"minify"}: code

```
a{background:url(a\ b)}
```

## prints {"mode":"minify","transforms":{"normalizeQuotes":false}}: code

```
a{background:url('a b')}
```

## prints {"mode":"copy"}: code

```
a{background:url('a b')}
```
