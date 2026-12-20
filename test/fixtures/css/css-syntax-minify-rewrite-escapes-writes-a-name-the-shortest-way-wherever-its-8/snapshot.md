## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,17|8,16] dimension[17,20|17,18|18,20]integer right-parenthesis[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="width" name[2,7] value[8,21]
      value: Function[8,21] name="--Foo" name[8,16]
        value: Dimension[17,20] name="px" value=1 integer name[18,20] value[17,18]
```

## prints {"mode":"beautify"}: code

```
a {
  width: --F\6f o(1px);
}

```

## prints {"mode":"minify"}: code

```
a{width:--Foo(1px)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
a{width:--Foo(1px)}
```

## prints {"mode":"copy"}: code

```
a{width:--F\6f o(1px)}
```
