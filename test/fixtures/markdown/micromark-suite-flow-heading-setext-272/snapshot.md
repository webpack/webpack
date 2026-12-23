## tokenizes: tokens

```
enter:setext-heading[0,15] enter:chunk-text[0,9] enter:data[0,3] exit:data[0,3] enter:hard-break-trailing[3,6] exit:hard-break-trailing[3,6] enter:data[6,9] exit:data[6,9] exit:chunk-text[0,9] enter:setext-heading-line[10,15] exit:setext-heading-line[10,15] exit:setext-heading[0,15] end=15
```

## parses: tree

```
Root[0,15]
  children: Heading[0,15] value=2 setext
    children[0]: Text[0,3] value="Foo"
    children[1]: Break[3,6]
    children[2]: Text[6,9] value="bar"
```

## prints {"mode":"beautify"}: code

```
Foo\
bar
---
```

## prints {"mode":"copy"}: code

```
Foo  
bar
-----
```
