## tokenizes: tokens

```
delim[0,1] delim[1,2] ident[2,5] left-curly-bracket[5,6] ident[6,11] colon[11,12] ident[12,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[5,16]
    prelude[0]: Delim[0,1] value="&"
    prelude[1]: Delim[1,2] value="."
    prelude[2]: Ident[2,5] value="foo"
    declarations: Declaration[6,15] name="color" name[6,11] value[12,15]
      value: Ident[12,15] value="red"
```

## prints {"mode":"beautify"}: code

```
&.foo {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
&.foo{color:red}
```

## prints {"mode":"copy"}: code

```
&.foo{color:red}
```
