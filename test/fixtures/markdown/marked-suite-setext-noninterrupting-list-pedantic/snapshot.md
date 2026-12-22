## tokenizes: tokens

```
enter:paragraph[0,2] enter:chunk-text[0,1] enter:data[0,1] exit:data[0,1] exit:chunk-text[0,1] exit:paragraph[0,2] enter:list-ordered[2,11] enter:list-item[2,11] enter:list-item-prefix[2,4] enter:list-item-value[2,3] exit:list-item-value[2,3] enter:list-item-marker[3,4] exit:list-item-marker[3,4] exit:list-item-prefix[2,4] enter:chunk-text[5,6] enter:data[5,6] exit:data[5,6] exit:chunk-text[5,6] enter:chunk-text[7,10] enter:data[7,10] exit:data[7,10] exit:chunk-text[7,10] exit:list-item[2,11] exit:list-ordered[2,11] enter:line-ending-blank[11,12] exit:line-ending-blank[11,12] enter:paragraph[12,14] enter:chunk-text[12,13] enter:data[12,13] exit:data[12,13] exit:chunk-text[12,13] exit:paragraph[12,14] enter:list-unordered[14,16] enter:list-item[14,16] enter:list-item-prefix[14,15] enter:list-item-marker[14,15] exit:list-item-marker[14,15] exit:list-item-prefix[14,15] exit:list-item[14,16] exit:list-unordered[14,16] enter:paragraph[16,20] enter:chunk-text[16,19] enter:data[16,19] exit:data[16,19] exit:chunk-text[16,19] exit:paragraph[16,20] end=20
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
