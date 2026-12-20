## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] error[6,6]:eof-in-string string[4,6|5,6] end=6
```

## parses: tree

```
Stylesheet[0,6]
  rules: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,6] name="b" name[2,3] value[4,6]
      value: String[4,6] value="}" value[5,6]
```

## parses: errors

```
error[6,6]:eof-in-string
```

## prints {"mode":"beautify"}: code

```
a {
  b: "}";
}

```

## prints {"mode":"minify"}: code

```
a{b:"}"}
```

## prints {"visit":{"types":["String"],"fields":["value"],"exit":false}}: visits

```
String[4,6] value="}"
```

## prints {"mode":"copy"}: code

```
a{b:'}
```
