## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] hash[8,15|9,15]# semicolon[15,16] ident[16,22] colon[22,23] number[23,24]integer whitespace[24,25] number[25,26]integer right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,15] name="color" name[2,7] value[8,15]
      value: Hash[8,15] value="ff0000" id name[9,15]
    declarations[1]: Declaration[16,26] name="margin" name[16,22] value[23,26]
      value[0]: Number[23,24] value=0 integer value[23,24]
      value[1]: Whitespace[24,25] value=" "
      value[2]: Number[25,26] value=0 integer value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  color: #ff0000;
  margin: 0 0;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;margin:0}
```

## prints {"mode":"minify","visit":{"types":["Declaration","Ident","Hash","Comment"],"exit":true,"at":[{"type":"Declaration","do":"skipChildren"}]}}: visits

```
Ident[0,1]
/Ident
Declaration[2,15] !skipChildren
/Declaration
Declaration[16,26] !skipChildren
/Declaration
```

## prints {"visit":{"types":["Declaration","Ident","Hash","Comment"],"exit":true,"at":[{"type":"Declaration","do":"skipChildren"}]}}: visits

```
Ident[0,1]
/Ident
Declaration[2,15] !skipChildren
/Declaration
Declaration[16,26] !skipChildren
/Declaration
```

## prints {"mode":"minify","visit":{"types":["Declaration","Ident","Hash","Comment"],"exit":true,"at":[{"type":"Declaration","do":"skipChildren"}]}}: code

```
a{color:red;margin:0}
```

## prints {"mode":"copy"}: code

```
a{color:#ff0000;margin:0 0}
```
