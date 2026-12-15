## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] string[4,7|5,6] whitespace[7,8] string[8,11|9,10] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="b" name[2,3] value[4,11]
      value[0]: String[4,7] value="x" value[5,6]
      value[1]: Whitespace[7,8] value=" "
      value[2]: String[8,11] value="y" value[9,10]
```

## prints {"mode":"beautify"}: code

```
a {
  b: "x" "y";
}

```

## prints {"mode":"minify"}: code

```
a{b:"x""y"}
```

## prints {"visit":{"types":["String"],"fields":["value"],"exit":false}}: visits

```
String[4,7] value="x"
String[8,11] value="y"
```

## prints {"mode":"copy"}: code

```
a{b:'x' 'y'}
```
