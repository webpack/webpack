## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] semicolon[5,6] ident[6,11] colon[11,12] ident[12,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[6,15] name="color" name[6,11] value[12,15]
      value: Ident[12,15] value="red"
```

## parses: errors

```
warning[5,6]:missing-qualified-rule-block
```

## prints {"mode":"beautify"}: code

```
a {
  foo;
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{foo;color:red}
```

## prints {"mode":"copy"}: code

```
a{foo;color:red}
```
