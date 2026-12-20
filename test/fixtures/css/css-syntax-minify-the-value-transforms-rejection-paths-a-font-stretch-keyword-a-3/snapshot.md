## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] ident[15,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="font-stretch" name[2,14] value[15,23]
      value: Ident[15,23] value="expanded"
```

## prints {"mode":"beautify"}: code

```
a {
  font-stretch: expanded;
}

```

## prints {"mode":"minify"}: code

```
a{font-stretch:125%}
```

## prints {"mode":"copy"}: code

```
a{font-stretch:expanded}
```
