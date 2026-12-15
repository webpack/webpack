## tokenizes: tokens

```
colon[0,1] function[1,3|1,2] url[3,13|7,12] right-parenthesis[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[14,25]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,14] name="x" name[1,2]
      value: Url[3,13] value="p.png" value[7,12]
    declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
      value: Ident[21,24] value="red"
```

## prints {"mode":"beautify"}: code

```
:x(url(p.png)) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:x(url(p.png)){color:red}
```

## prints {"skip":{"selectorPrelude":true},"visit":{"types":["Url"],"fields":["value"],"exit":false}}: visits

```
Url[3,13] value="p.png"
```

## prints {"mode":"copy"}: code

```
:x(url(p.png)){color:red}
```
