## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] url[13,23|17,22] function[23,27|23,26] ident[27,30] right-parenthesis[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,31] name="background" name[2,12] value[13,31]
      value[0]: Url[13,23] value="A.PNG" value[17,22]
      value[1]: Function[23,31] name="var" name[23,26]
        value: Ident[27,30] value="--x"
```

## prints {"mode":"beautify"}: code

```
a {
  background: URL(A.PNG) var(--x);
}

```

## prints {"mode":"minify"}: code

```
a{background:URL(A.PNG)var(--x)}
```

## prints {"mode":"copy"}: code

```
a{background:URL(A.PNG)var(--x)}
```
