## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] ident[10,11] comma[11,12] hash[12,19|13,19]# right-parenthesis[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="x" name[2,3] value[4,20]
      value: Function[4,20] name="paint" name[4,9]
        value[0]: Ident[10,11] value="w"
        value[1]: Comma[11,12] value=","
        value[2]: Hash[12,19] value="ffffff" id name[13,19]
```

## prints {"mode":"beautify"}: code

```
a {
  x: paint(w, #ffffff);
}

```

## prints {"mode":"minify"}: code

```
a{x:paint(w,#ffffff)}
```

## prints {"mode":"copy"}: code

```
a{x:paint(w,#ffffff)}
```
