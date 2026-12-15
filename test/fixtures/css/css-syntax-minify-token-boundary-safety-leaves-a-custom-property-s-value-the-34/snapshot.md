## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] error[11,11]:eof-in-url url[4,11|8,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="b" name[2,3] value[4,11]
      value: Url[4,11] value="./i" value[8,11]
```

## parses: errors

```
error[11,11]:eof-in-url
```

## prints {"mode":"beautify"}: code

```
a {
  b: url(./i);
}

```

## prints {"mode":"minify"}: code

```
a{b:url(./i)}
```

## prints {"mode":"copy"}: code

```
a{b:URL(./i
```
