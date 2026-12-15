## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] number[4,7]integer whitespace[7,8] delim[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,9] name="b" name[2,3] value[4,9]
      value[0]: Number[4,7] value=123 integer value[4,7]
      value[1]: Whitespace[7,8] value=" "
      value[2]: Delim[8,9] value="%"
```

## prints {"mode":"beautify"}: code

```
a {
  b: 123 %;
}

```

## prints {"mode":"minify"}: code

```
a{b:123 %}
```

## prints {"mode":"copy"}: code

```
a{b:123 %}
```
