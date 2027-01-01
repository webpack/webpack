## tokenizes: tokens

```
left-curly-bracket[0,1] ident[1,2] colon[2,3] function[3,9|3,8] dimension[9,12|9,10|10,12]integer whitespace[12,13] number[13,15]integer end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[0,15]
    declarations: Declaration[1,15] name="a" name[1,2] value[3,15]
      value: Function[3,15] name="inset" name[3,8]
        value[0]: Dimension[9,12] name="mm" value=0 integer name[10,12] value[9,10]
        value[1]: Whitespace[12,13] value=" "
        value[2]: Number[13,15] value=-1 integer value[13,15]
```

## prints {"mode":"beautify"}: code

```
 {
  a: inset(0mm -1);
}

```

## prints {"mode":"minify"}: code

```
{a:inset(0-1)}
```

## prints {"mode":"copy"}: code

```
{a:inset(0mm -1
```
