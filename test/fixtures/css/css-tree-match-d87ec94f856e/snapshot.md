## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,6|4,5] left-parenthesis[6,7] right-parenthesis[7,8] right-parenthesis[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,9] name="p" name[2,3] value[4,9]
      value: Function[4,9] name="a" name[4,5]
        value: SimpleBlock[6,8] value="("
```

## prints {"mode":"beautify"}: code

```
a {
  p: a(());
}

```

## prints {"mode":"minify"}: code

```
a{p:a(())}
```

## prints {"mode":"copy"}: code

```
a{p:a(())}
```
