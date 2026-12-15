## tokenizes: tokens

```
delim[0,1] left-curly-bracket[1,2] ident[2,3] right-curly-bracket[3,4] whitespace[4,5] delim[5,6] left-curly-bracket[6,7] ident[7,8] right-curly-bracket[8,9] whitespace[9,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules[0]: QualifiedRule[0,4] block[1,4]
    prelude: Delim[0,1] value="#"
  rules[1]: QualifiedRule[5,9] block[6,9]
    prelude: Delim[5,6] value="#"
  rules[2]: QualifiedRule[10,21] block[10,21]
    declarations: Declaration[11,20] name="color" name[11,16] value[17,20]
      value: Ident[17,20] value="red"
```

## parses: errors

```
warning[3,4]:unexpected-right-curly-bracket warning[8,9]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
# {
  a;
}
# {
  a;
}
 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
#{a}{color:red}
```

## prints {"mode":"copy"}: code

```
#{a} #{a} {color:red}
```
