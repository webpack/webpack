## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] error[8,8]:eof-in-string string[4,8|5,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: QualifiedRule[0,8] block[1,8]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,8] name="b" name[2,3] value[4,8]
      value: String[4,8] value="xy}" value[5,8]
```

## parses: errors

```
error[8,8]:eof-in-string
```

## prints {"mode":"beautify"}: code

```
a {
  b: "xy}";
}

```

## prints {"mode":"minify"}: code

```
a{b:"xy}"}
```

## prints {"visit":{"types":["String"],"fields":["value"],"exit":false}}: visits

```
String[4,8] value="xy}"
```

## prints {"mode":"copy"}: code

```
a{b:'xy}
```
