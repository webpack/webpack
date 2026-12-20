## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,8|6,7] ident[8,9] right-parenthesis[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="--x" name[2,5] value[6,10]
      value: Function[6,10] name="f" name[6,7]
        value: Ident[8,9] value="a"
```

## prints {"mode":"beautify"}: code

```
a {
  --x: f(a);
}

```

## prints {"mode":"minify"}: code

```
a{--x:f(a)}
```

## prints {"mode":"copy"}: code

```
a{--x:f(a)}
```
