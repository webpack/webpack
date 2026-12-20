## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] error[13,13]:eof-in-string string[10,13|11,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="content" name[2,9] value[10,13]
      value: String[10,13] value="a" value[11,13]
```

## parses: errors

```
error[13,13]:eof-in-string
```

## prints {"mode":"beautify"}: code

```
a {
  content: "a";
}

```

## prints {"mode":"minify"}: code

```
a{content:"a"}
```

## prints {"mode":"copy"}: code

```
a{content:"a\
```
