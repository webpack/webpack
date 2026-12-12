## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] url[4,22|10,19] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="p" name[2,3] value[4,22]
      value: Url[4,22] value="p{1};.png" value[10,19]
```

## prints {"mode":"beautify"}: code

```
a {
  p: url(  p{1};.png  );
}
```

## prints {"mode":"minify"}: code

```
a{p:url(p{1};.png)}
```

## prints {"mode":"copy"}: code

```
a{p:url(  p{1};.png  )}
```
