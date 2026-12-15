## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] ident[11,17] whitespace[17,18] ident[18,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="overflow" name[2,10] value[11,22]
      value[0]: Ident[11,17] value="hidden"
      value[1]: Whitespace[17,18] value=" "
      value[2]: Ident[18,22] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  overflow: hidden auto;
}

```

## prints {"mode":"minify"}: code

```
a{overflow:hidden auto}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 60"]}}: code

```
a{overflow-x:hidden;overflow-y:auto}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 67"]}}: code

```
a{overflow-x:hidden;overflow-y:auto}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]},"transforms":{"lowerUnsupported":false}}: code

```
a{overflow:hidden auto}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 68"]}}: code

```
a{overflow:hidden auto}
```

## prints {"mode":"copy"}: code

```
a{overflow:hidden auto}
```
