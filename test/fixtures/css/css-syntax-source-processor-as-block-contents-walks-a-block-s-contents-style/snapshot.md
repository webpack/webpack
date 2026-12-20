## tokenizes: tokens

```
ident[0,5] colon[5,6] whitespace[6,7] ident[7,10] semicolon[10,11] whitespace[11,12] ident[12,22] colon[22,23] whitespace[23,24] url[24,34|28,33] end=34
```

## parses: tree

```
Stylesheet[0,34]
```

## parses: errors

```
error[34,34]:eof-in-qualified-rule
```

## prints {"as":"block-contents","visit":{"types":["Declaration","Url"],"fields":["name","value"],"exit":false}}: visits

```
Declaration[0,10] name="color" value=""
Declaration[12,34] name="background" value=""
Url[24,34] name="" value="a.png"
```

## prints {"mode":"copy"}: code

```
color: red; background: url(a.png)
```
