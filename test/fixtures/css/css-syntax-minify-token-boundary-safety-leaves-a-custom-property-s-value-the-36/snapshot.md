## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] error[13,13]:eof-in-url url[4,13|10,11] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="b" name[2,3] value[4,13]
      value: Url[4,13] value="x" value[10,11]
```

## parses: errors

```
error[13,13]:eof-in-url
```

## prints {"mode":"beautify"}: code

```
a {
  b: url(  x  );
}
```

## prints {"mode":"minify"}: code

```
a{b:url(x)}
```

## prints {"mode":"copy"}: code

```
a{b:url(  x  
```
