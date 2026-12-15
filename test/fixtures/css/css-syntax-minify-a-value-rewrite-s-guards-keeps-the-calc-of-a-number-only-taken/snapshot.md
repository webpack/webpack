## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] function[15,20|15,19] number[20,21]integer right-parenthesis[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="stroke-width" name[2,14] value[15,22]
      value: Function[15,22] name="calc" name[15,19]
        value: Number[20,21] value=5 integer value[20,21]
```

## prints {"mode":"beautify"}: code

```
a {
  stroke-width: calc(5);
}

```

## prints {"mode":"minify"}: code

```
a{stroke-width:calc(5)}
```

## prints {"mode":"copy"}: code

```
a{stroke-width:calc(5)}
```
