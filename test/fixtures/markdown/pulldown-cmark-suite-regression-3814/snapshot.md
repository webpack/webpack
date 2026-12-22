## tokenizes: tokens

```
enter:setext-heading[0,17] enter:chunk-text[0,13] enter:data[0,7] exit:data[0,7] enter:hard-break-escape[7,9] exit:hard-break-escape[7,9] enter:data[9,13] exit:data[9,13] exit:chunk-text[0,13] enter:setext-heading-line[14,17] exit:setext-heading-line[14,17] exit:setext-heading[0,17] end=17
```

## parses: tree

```
Root[0,17]
  children: Heading[0,17] value=2 setext
    children[0]: Text[0,4] value="x  2"
    children[1]: Text[4,5] value="\n"
    children[2]: Text[5,7] value=":x"
    children[3]: Break[7,9]
    children[4]: Text[11,13] value="{}"
```

## prints {"mode":"beautify"}: code

```
x  2
:x\
{}
---
```

## prints {"mode":"copy"}: code

```
x  2
:x\
  {}
 -

```
