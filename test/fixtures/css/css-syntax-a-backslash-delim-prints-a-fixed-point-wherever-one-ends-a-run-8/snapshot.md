## tokenizes: tokens

```
ident[0,1] comment[1,5|3,3|1,3]/* warning[5,6]:invalid-escape delim[5,6] whitespace[6,7] left-curly-bracket[7,8] ident[8,13] colon[13,14] ident[14,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[7,18]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Delim[5,6] value="�"
    prelude[2]: Whitespace[6,7] value="\n"
    declarations: Declaration[8,17] name="color" name[8,13] value[14,17]
      value: Ident[14,17] value="red"
```

## parses: errors

```
warning[5,6]:invalid-escape
```

## prints {"mode":"beautify"}: code

```
a/**/\
 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a/**/\
{color:red}
```

## prints {"mode":"copy"}: code

```
a/**/\
{color:red}
```
