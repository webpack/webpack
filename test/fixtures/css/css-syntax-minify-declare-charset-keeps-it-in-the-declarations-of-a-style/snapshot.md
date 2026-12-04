## tokenizes: tokens

```
ident[0,7] colon[7,8] string[8,16|9,15] end=16
```

## parses: tree

```
Stylesheet[0,16]
```

## parses: errors

```
error[16,16]:eof-in-qualified-rule
```

## prints {"mode":"minify","declareCharset":true,"as":"block-contents"}: code

```
content:"\1F600"
```

## prints {"print":"cssMinify","as":"block-contents"}: code

```
content:"\1F600"
── map
{"version":3,"file":"index.css","sources":["index.css"],"sourcesContent":["content:\"\\1F600\""],"names":[],"mappings":"AAAA"}
```
