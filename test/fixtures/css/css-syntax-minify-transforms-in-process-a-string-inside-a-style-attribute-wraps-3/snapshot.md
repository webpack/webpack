## tokenizes: tokens

```
ident[0,7] colon[7,8] string[8,25|9,24] end=25
```

## parses: tree

```
Stylesheet[0,25]
```

## parses: errors

```
error[25,25]:eof-in-qualified-rule
```

## prints {"mode":"minify","as":"block-contents"}: code

```
content:'say "hi" it\'s'
```

## prints {"mode":"copy"}: code

```
content:"say \"hi\" it's"
```
