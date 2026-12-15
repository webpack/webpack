## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] number[7,8]integer whitespace[8,9] number[9,10]integer whitespace[10,11] ident[11,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="flex" name[2,6] value[7,22]
      value[0]: Number[7,8] value=1 integer value[7,8]
      value[1]: Whitespace[8,9] value=" "
      value[2]: Number[9,10] value=1 integer value[9,10]
      value[3]: Whitespace[10,11] value=" "
      value[4]: Ident[11,22] value="max-content"
```

## prints {"mode":"beautify"}: code

```
a {
  flex: 1 1 max-content;
}

```

## prints {"mode":"minify"}: code

```
a{flex:max-content}
```

## prints {"mode":"copy"}: code

```
a{flex:1 1 max-content}
```
