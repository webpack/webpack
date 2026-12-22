## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] number[4,5]integer right-curly-bracket[5,6] end=6
```

## parses: tree

```
Stylesheet[0,6]
  rules: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="b" name[2,3] value[4,5]
      value: Number[4,5] value=1 integer value[4,5]
```

## prints {"mode":"beautify"}: code

```
a {
  b: 1;
}

```

## prints {"mode":"minify"}: code

```
a{b:1}
```

## prints {"mode":"copy"}: code

```
a{b:1}
```

## prints {"mode":"minify","visit":{"types":["Number"],"exit":false,"at":[{"type":"Number","do":"setValue","args":["x"]}]}}: code

```
a{b:1}
```

## prints {"mode":"minify","visit":{"types":["Number"],"exit":false,"at":[{"type":"Number","do":"setValue","args":["x"]}]}}: visits

```
Number[4,5] !setValue: css syntax: a Number holds no "x"
```

## prints {"mode":"minify","visit":{"types":["Number"],"exit":false,"at":[{"type":"Number","do":"setFlag","args":[{"Flag":"integer"},false]}]}}: code

```
a{b:1}
```

## prints {"mode":"minify","visit":{"types":["Number"],"exit":false,"at":[{"type":"Number","do":"setFlag","args":[{"Flag":"integer"},false]}]}}: visits

```
Number[4,5] !setFlag: css syntax: a Number's type flag follows from its text; set its value instead
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"exit":false,"at":[{"type":"Declaration","do":"setValue","args":["x"]}]}}: code

```
a{b:1}
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"exit":false,"at":[{"type":"Declaration","do":"setValue","args":["x"]}]}}: visits

```
Declaration[2,5] !setValue: css syntax: a Declaration has no value an edit sets
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"exit":false,"at":[{"type":"Declaration","do":"remove"},{"type":"Declaration","do":"remove","args":[{"node":"self"}]}]}}: visits

```
Declaration[2,5] !remove !remove: css syntax: the Declaration is not in the tree
```

## prints {"mode":"minify","visit":{"types":["Number"],"exit":false,"at":[{"type":"Number","do":"setFlag","args":[{"Flag":"integer"},true]}]}}: code

```
a{b:1}
```

## prints {"mode":"minify","visit":{"types":["Number"],"exit":false,"at":[{"type":"Number","do":"setFlag","args":[{"Flag":"integer"},true]}]}}: visits

```
Number[4,5] !setFlag
```
