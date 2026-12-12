## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] string[10,22|11,21] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="content" name[2,9] value[10,22]
      value: String[10,22] value="say \"hi\"" value[11,21]
```

## prints {"mode":"beautify"}: code

```
a {
  content: "say \"hi\"";
}
```

## prints {"mode":"minify"}: code

```
a{content:'say "hi"'}
```

## prints {"mode":"copy"}: code

```
a{content:"say \"hi\""}
```
