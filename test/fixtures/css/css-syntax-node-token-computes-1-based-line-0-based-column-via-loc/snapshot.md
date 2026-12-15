## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,5] ident[5,10] colon[10,11] whitespace[11,12] ident[12,15] whitespace[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[5,16] name="color" name[5,10] value[12,15]
      value: Ident[12,15] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{color:red}
```

## prints {"visit":{"types":["Declaration"],"fields":["loc"],"exit":false}}: visits

```
Declaration[5,16] loc=[2,2,3,0]
```

## prints {"mode":"copy"}: code

```
a{
  color: red
}
```
