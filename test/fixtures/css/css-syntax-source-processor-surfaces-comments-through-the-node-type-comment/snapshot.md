## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] comment[11,17|13,15|11,13]/* right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red /*!c*/;
}

```

## prints {"mode":"minify"}: code

```
a{color:red}/*!c*/
```

## prints {"visit":{"types":["Declaration","Comment"],"fields":["source"],"exit":false}}: visits

```
Comment[11,17] source="/*!c*/"
Declaration[2,17] source="color:red/*!c*/"
```

## prints {"mode":"copy"}: code

```
a{color:red/*!c*/}
```
