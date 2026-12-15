## tokenizes: tokens

```
right-curly-bracket[0,1] right-curly-bracket[1,2] whitespace[2,3] ident[3,4] left-curly-bracket[4,5] ident[5,10] colon[10,11] ident[11,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[4,15]
    prelude[0]: RightCurlyBracket[0,1] value="}"
    prelude[1]: RightCurlyBracket[1,2] value="}"
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Ident[3,4] value="a"
    declarations: Declaration[5,14] name="color" name[5,10] value[11,14]
      value: Ident[11,14] value="red"
```

## parses: errors

```
warning[0,1]:unexpected-right-curly-bracket warning[1,2]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
}} a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
}}a{color:red}
```

## prints {"skip":{"selectorPrelude":true},"visit":{"types":["Ident","Declaration"],"fields":["name","value"],"exit":false}}: visits

```
Declaration[5,14] name="color" value=""
Ident[11,14] name="" value="red"
```

## prints {"mode":"copy"}: code

```
}} a{color:red}
```
