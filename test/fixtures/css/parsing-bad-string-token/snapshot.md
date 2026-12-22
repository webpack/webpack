## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,12] colon[12,13] whitespace[13,14] warning[21,22]:newline-in-string bad-string[14,21|15,21] whitespace[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[5,22]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,22] name="value" name[7,12] value[14,21]
      value: BadString[14,21] value="\"string" value[15,21]
```

## parses: errors

```
warning[21,22]:newline-in-string
```

## prints {"mode":"beautify"}: code

```
.foo {
  value: "string
;
}

```

## prints {"mode":"minify"}: code

```
.foo{value:"string
}
```

## prints {"mode":"copy"}: code

```
.foo { value: "string

```
