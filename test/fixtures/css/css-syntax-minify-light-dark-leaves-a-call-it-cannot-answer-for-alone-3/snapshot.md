## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,17|6,16] ident[17,20] comma[20,21] ident[21,25] right-parenthesis[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="--x" name[2,5] value[6,26]
      value: Function[6,26] name="light-dark" name[6,16]
        value[0]: Ident[17,20] value="red"
        value[1]: Comma[20,21] value=","
        value[2]: Ident[21,25] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  --x: light-dark(red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{--x:light-dark(red,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{--x:light-dark(red,blue)}
```

## prints {"mode":"copy"}: code

```
a{--x:light-dark(red,blue)}
```
