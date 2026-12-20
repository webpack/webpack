## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] url[4,29|10,26] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="p" name[2,3] value[4,29]
      value: Url[4,29] value="1 (2).png" value[10,26]
```

## prints {"mode":"beautify"}: code

```
a {
  p: url(  \31 \ \(2\)\.png  );
}

```

## prints {"mode":"minify"}: code

```
a{p:url(\31 \ \(2\)\.png)}
```

## prints {"mode":"copy"}: code

```
a{p:url(  \31 \ \(2\)\.png  )}
```
