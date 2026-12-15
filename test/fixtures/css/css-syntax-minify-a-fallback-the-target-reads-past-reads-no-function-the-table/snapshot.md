## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,16] semicolon[16,17] ident[17,27] colon[27,28] function[28,34|28,33] ident[34,35] right-parenthesis[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="background" name[2,12] value[13,16]
      value: Ident[13,16] value="red"
    declarations[1]: Declaration[17,36] name="background" name[17,27] value[28,36]
      value: Function[28,36] name="paint" name[28,33]
        value: Ident[34,35] value="x"
```

## prints {"mode":"beautify"}: code

```
a {
  background: red;
  background: paint(x);
}

```

## prints {"mode":"minify"}: code

```
a{background:red;background:paint(x)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{background:red;background:paint(x)}
```

## prints {"mode":"copy"}: code

```
a{background:red;background:paint(x)}
```
