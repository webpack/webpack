## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,11|6,10] dimension[11,14|11,12|12,14]integer whitespace[14,15] error[18,18]:eof-in-comment comment[15,18|17,18|15,17]/* end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="--x" name[2,5] value[6,18]
      value: Function[6,18] name="calc" name[6,10]
        value[0]: Dimension[11,14] name="px" value=1 integer name[12,14] value[11,12]
        value[1]: Whitespace[14,15] value=" "
```

## parses: errors

```
error[18,18]:eof-in-comment
```

## prints {"mode":"beautify"}: code

```
a {
  --x: calc(1px /*!*/);
}

```

## prints {"mode":"minify"}: code

```
a{--x:calc(1px /*!
```

## prints {"mode":"copy"}: code

```
a{--x:calc(1px /*!
```
