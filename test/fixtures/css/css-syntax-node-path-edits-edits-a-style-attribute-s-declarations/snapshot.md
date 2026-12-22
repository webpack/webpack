## tokenizes: tokens

```
ident[0,5] colon[5,6] ident[6,9] semicolon[9,10] ident[10,16] colon[16,17] number[17,18]integer end=18
```

## parses: tree

```
Stylesheet[0,18]
```

## parses: errors

```
error[18,18]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
color:red;margin:0
```

## prints {"mode":"minify","as":"block-contents","visit":{"types":["Declaration"],"exit":false,"at":[{"type":"Declaration","name":"color","do":"insert","args":["after","top:1"]},{"type":"Declaration","name":"margin","do":"remove"}]}}: code

```
color:red;top:1
```

## prints {"mode":"minify","as":"block-contents","visit":{"types":["Declaration"],"exit":false,"at":[{"type":"Declaration","name":"color","do":"insert","args":["after","top:1"]},{"type":"Declaration","name":"margin","do":"remove"}]}}: visits

```
Declaration[0,9] !insert
Declaration[18,23]
Declaration[10,18] !remove
```
