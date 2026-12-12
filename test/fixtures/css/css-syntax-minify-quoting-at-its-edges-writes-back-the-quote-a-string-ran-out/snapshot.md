## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] error[15,15]:eof-in-string string[10,15|11,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="content" name[2,9] value[10,15]
      value: String[10,15] value="a\"}" value[11,15]
```

## parses: errors

```
error[15,15]:eof-in-string
```

## prints {"mode":"beautify"}: code

```
a {
  content: "a\"}";
}
```

## prints {"mode":"minify"}: code

```
a{content:'a"}'}
```

## prints {"mode":"copy"}: code

```
a{content:"a\"}
```
