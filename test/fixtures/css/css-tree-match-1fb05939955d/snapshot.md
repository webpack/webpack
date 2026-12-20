## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,6|4,5] right-parenthesis[6,7] whitespace[7,8] function[8,10|8,9] right-parenthesis[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="p" name[2,3] value[4,11]
      value[0]: Function[4,7] name="a" name[4,5]
      value[1]: Whitespace[7,8] value=" "
      value[2]: Function[8,11] name="a" name[8,9]
```

## prints {"mode":"beautify"}: code

```
a {
  p: a() a();
}

```

## prints {"mode":"minify"}: code

```
a{p:a()a()}
```

## prints {"mode":"copy"}: code

```
a{p:a() a()}
```
