## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,7] whitespace[7,8] warning[12,13]:newline-in-string bad-string[8,12|9,12] whitespace[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="p" name[2,3] value[4,12]
      value[0]: Ident[4,7] value="foo"
      value[1]: Whitespace[7,8] value=" "
      value[2]: BadString[8,12] value="'asd" value[9,12]
```

## parses: errors

```
warning[12,13]:newline-in-string
```

## prints {"mode":"beautify"}: code

```
a {
  p: foo 'asd
;
}

```

## prints {"mode":"minify"}: code

```
a{p:foo'asd
}
```

## prints {"mode":"copy"}: code

```
a{p:foo 'asd
}
```
