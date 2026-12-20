## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] error[22,22]:eof-in-string string[10,22|11,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="content" name[2,9] value[10,22]
      value: String[10,22] value="unfinished" value[11,22]
```

## parses: errors

```
error[22,22]:eof-in-string
```

## prints {"mode":"beautify"}: code

```
a {
  content: "unfinished";
}

```

## prints {"mode":"minify"}: code

```
a{content:"unfinished"}
```

## prints {"mode":"minify","source":"input.css"}: code

```
a{content:"unfinished"}
```

## prints {"mode":"copy"}: code

```
a{content:'unfinished\
```
