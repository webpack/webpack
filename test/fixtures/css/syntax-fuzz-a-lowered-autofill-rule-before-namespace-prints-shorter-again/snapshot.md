## tokenizes: tokens

```
colon[0,1] ident[1,9] whitespace[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] at-keyword[12,22|13,22] whitespace[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules[0]: QualifiedRule[0,12] block[10,12]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,9] value="autofill"
    prelude[2]: Whitespace[9,10] value=" "
  rules[1]: AtRule[12,23] name="namespace" name[13,22]
    prelude: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
:autofill {
}
@namespace;

```

## prints {"mode":"minify"}: code

```
:autofill{}@namespace;
```

## prints {"mode":"copy"}: code

```
:autofill {}@namespace 
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
:autofill{}@namespace;
```
