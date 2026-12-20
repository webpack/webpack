## tokenizes: tokens

```
at-keyword[0,4|1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,10] colon[10,11] whitespace[11,12] ident[12,15] semicolon[15,16] whitespace[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: AtRule[0,18] name="foo" name[1,4] block[5,18]
    prelude: Whitespace[4,5] value=" "
    declarations: Declaration[7,15] name="foo" name[7,10] value[12,15]
      value: Ident[12,15] value="bar"
```

## prints {"mode":"beautify"}: code

```
@foo {
  foo: bar;
}

```

## prints {"mode":"minify"}: code

```
@foo{foo:bar}
```

## prints {"mode":"copy"}: code

```
@foo { foo: bar; }
```
