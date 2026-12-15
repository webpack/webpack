## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,7] whitespace[7,8] ident[8,11] comma[11,12] whitespace[12,13] ident[13,16] whitespace[16,17] ident[17,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="p" name[2,3] value[4,20]
      value[0]: Ident[4,7] value="foo"
      value[1]: Whitespace[7,8] value=" "
      value[2]: Ident[8,11] value="red"
      value[3]: Comma[11,12] value=","
      value[4]: Whitespace[12,13] value=" "
      value[5]: Ident[13,16] value="red"
      value[6]: Whitespace[16,17] value=" "
      value[7]: Ident[17,20] value="foo"
```

## prints {"mode":"beautify"}: code

```
a {
  p:
    foo red,
    red foo;
}

```

## prints {"mode":"minify"}: code

```
a{p:foo red,red foo}
```

## prints {"mode":"copy"}: code

```
a{p:foo red, red foo}
```
