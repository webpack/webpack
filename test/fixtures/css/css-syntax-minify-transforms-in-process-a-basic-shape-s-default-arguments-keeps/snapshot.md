## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,17|12,16] right-parenthesis[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="clip-path" name[2,11] value[12,18]
      value: Function[12,18] name="rect" name[12,16]
```

## prints {"mode":"beautify"}: code

```
a {
  clip-path: rect();
}

```

## prints {"mode":"minify"}: code

```
a{clip-path:rect()}
```

## prints {"mode":"copy"}: code

```
a{clip-path:rect()}
```
