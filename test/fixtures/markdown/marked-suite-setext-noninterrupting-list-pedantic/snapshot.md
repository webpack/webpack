## tokenizes: tokens

```
enter:setext-heading[0,11] enter:chunk-text[0,6] enter:data[0,6] exit:data[0,6] exit:chunk-text[0,6] enter:setext-heading-line[7,11] exit:setext-heading-line[7,11] exit:setext-heading[0,11] enter:line-ending-blank[11,12] exit:line-ending-blank[11,12] enter:setext-heading[12,20] enter:chunk-text[12,15] enter:data[12,15] exit:data[12,15] exit:chunk-text[12,15] enter:setext-heading-line[16,20] exit:setext-heading-line[16,20] exit:setext-heading[12,20] end=20
```

## parses: tree

```
Root[0,20]
  children[0]: Heading[0,11] value=1 setext
    children[0]: Text[0,1] value="a"
    children[1]: Text[1,2] value="\n"
    children[2]: Text[2,6] value="2. b"
  children[1]: Heading[12,20] value=1 setext
    children[0]: Text[12,13] value="a"
    children[1]: Text[13,14] value="\n"
    children[2]: Text[14,15] value="+"
```

## prints {"mode":"beautify"}: code

```
a
2. b
===

a
+
===
```

## prints {"mode":"copy"}: code

```
a
2. b
===

a
+
===

```
