## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] number[8,9]integer whitespace[9,10] ident[10,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="--var" name[2,7] value[8,13]
      value[0]: Number[8,9] value=1 integer value[8,9]
      value[1]: Whitespace[9,10] value=" "
      value[2]: Ident[10,13] value="foo"
```

## prints {"mode":"beautify"}: code

```
a {
  --var: 1 foo;
}

```

## prints {"mode":"minify"}: code

```
a{--var:1 foo}
```

## prints {"mode":"copy"}: code

```
a{--var:1 foo}
```
