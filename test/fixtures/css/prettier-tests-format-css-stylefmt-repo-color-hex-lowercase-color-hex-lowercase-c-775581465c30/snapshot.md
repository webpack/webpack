## tokenizes: tokens

```
delim[0,1] ident[1,4] left-curly-bracket[4,5] ident[5,10] colon[10,11] hash[11,18|12,18]# right-curly-bracket[18,19] whitespace[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,19] block[4,19]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    declarations: Declaration[5,18] name="color" name[5,10] value[11,18]
      value: Hash[11,18] value="ABCDEF" id name[12,18]
```

## prints {"mode":"beautify"}: code

```
.foo {
  color: #abcdef;
}

```

## prints {"mode":"minify"}: code

```
.foo{color:#abcdef}
```

## prints {"mode":"copy"}: code

```
.foo{color:#ABCDEF}

```
