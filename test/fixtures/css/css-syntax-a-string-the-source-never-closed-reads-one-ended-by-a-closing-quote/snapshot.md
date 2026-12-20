## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] string[4,8|5,7] right-curly-bracket[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,9] block[1,9]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,8] name="b" name[2,3] value[4,8]
      value: String[4,8] value="xy" value[5,7]
```

## prints {"mode":"beautify"}: code

```
a {
  b: "xy";
}

```

## prints {"mode":"minify"}: code

```
a{b:"xy"}
```

## prints {"visit":{"types":["String"],"fields":["value"],"exit":false}}: visits

```
String[4,8] value="xy"
```

## prints {"mode":"copy"}: code

```
a{b:'xy'}
```
