## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] error[5,5]:eof-in-string string[4,5|5,5] end=5
```

## parses: tree

```
Stylesheet[0,5]
  rules: QualifiedRule[0,5] block[1,5]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="b" name[2,3] value[4,5]
      value: String[4,5] value[5,5]
```

## parses: errors

```
error[5,5]:eof-in-string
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
String[4,5] value=""
```

## prints {"mode":"copy"}: code

```
a{b:'
```
