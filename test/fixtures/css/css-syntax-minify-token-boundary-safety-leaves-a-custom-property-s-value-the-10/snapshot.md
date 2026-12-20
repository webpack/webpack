## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,11|6,10] dimension[11,14|11,12|12,14]integer whitespace[14,15] error[19,19]:eof-in-comment comment[15,19|17,19|15,17]/* end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="--x" name[2,5] value[6,19]
      value: Function[6,19] name="calc" name[6,10]
        value[0]: Dimension[11,14] name="px" value=1 integer name[12,14] value[11,12]
        value[1]: Whitespace[14,15] value=" "
```

## parses: errors

```
error[19,19]:eof-in-comment
```

## prints {"mode":"beautify"}: code

```
a {
  --x: calc(1px /*!)*/);
}

```

## prints {"mode":"minify"}: code

```
a{--x:calc(1px /*!)
```

## prints {"mode":"copy"}: code

```
a{--x:calc(1px /*!)
```
