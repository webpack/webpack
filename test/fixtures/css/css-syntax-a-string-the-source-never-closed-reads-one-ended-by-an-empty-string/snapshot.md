## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] string[4,6|5,5] right-curly-bracket[6,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
  rules: QualifiedRule[0,7] block[1,7]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,6] name="b" name[2,3] value[4,6]
      value: String[4,6] value[5,5]
```

## prints {"mode":"beautify"}: code

```
a {
  b: "";
}

```

## prints {"mode":"minify"}: code

```
a{b:""}
```

## prints {"visit":{"types":["String"],"fields":["value"],"exit":false}}: visits

```
String[4,6] value=""
```

## prints {"mode":"copy"}: code

```
a{b:''}
```
