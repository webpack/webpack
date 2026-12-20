## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] error[11,11]:eof-in-url url[6,11|10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="--u" name[2,5] value[6,11]
      value: Url[6,11] value="x" value[10,11]
```

## parses: errors

```
error[11,11]:eof-in-url
```

## prints {"mode":"beautify"}: code

```
a {
  --u: url(x);
}

```

## prints {"mode":"minify"}: code

```
a{--u:url(x
```

## prints {"mode":"copy"}: code

```
a{--u:url(x
```
