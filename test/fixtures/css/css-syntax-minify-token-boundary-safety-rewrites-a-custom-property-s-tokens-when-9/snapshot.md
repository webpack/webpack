## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,14|6,13] hash[14,21|15,21]# right-parenthesis[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="--x" name[2,5] value[6,22]
      value: Function[6,22] name="some-fn" name[6,13]
        value: Hash[14,21] value="ffffff" id name[15,21]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: some-fn(#ffffff);
}

```

## prints {"mode":"minify"}: code

```
a{--x:some-fn(#ffffff)}
```

## prints {"mode":"minify","rewriteCustomProperties":true}: code

```
a{--x:some-fn(#ffffff)}
```

## prints {"mode":"copy"}: code

```
a{--x:some-fn(#ffffff)}
```
