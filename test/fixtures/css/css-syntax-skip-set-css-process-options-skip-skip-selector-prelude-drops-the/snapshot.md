## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] delim[5,6] ident[6,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[9,20]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Delim[5,6] value="."
    prelude[4]: Ident[6,9] value="bar"
    declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
      value: Ident[16,19] value="red"
```

## prints {"mode":"beautify"}: code

```
.foo .bar {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.foo .bar{color:red}
```

## prints {"skip":{"selectorPrelude":true},"visit":{"types":["Ident","Declaration"],"fields":["name","value"],"exit":false}}: visits

```
Declaration[10,19] name="color" value=""
Ident[16,19] name="" value="red"
```

## prints {"mode":"copy"}: code

```
.foo .bar{color:red}
```
