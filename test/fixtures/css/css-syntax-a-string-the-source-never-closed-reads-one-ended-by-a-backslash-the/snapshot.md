## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] string[4,9|5,8] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,9] name="b" name[2,3] value[4,9]
      value: String[4,9] value="a\\" value[5,8]
```

## prints {"mode":"beautify"}: code

```
a {
  b: "a\\";
}

```

## prints {"mode":"minify"}: code

```
a{b:"a\\"}
```

## prints {"visit":{"types":["String"],"fields":["value"],"exit":false}}: visits

```
String[4,9] value="a\\"
```

## prints {"mode":"copy"}: code

```
a{b:'a\\'}
```
