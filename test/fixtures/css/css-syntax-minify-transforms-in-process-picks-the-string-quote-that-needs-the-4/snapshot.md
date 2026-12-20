## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] string[10,20|11,19] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="content" name[2,9] value[10,20]
      value: String[10,20] value="say \"hi\"" value[11,19]
```

## prints {"mode":"beautify"}: code

```
a {
  content: 'say "hi"';
}

```

## prints {"mode":"minify"}: code

```
a{content:'say "hi"'}
```

## prints {"mode":"copy"}: code

```
a{content:'say "hi"'}
```
