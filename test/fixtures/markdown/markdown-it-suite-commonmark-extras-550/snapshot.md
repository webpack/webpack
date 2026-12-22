## tokenizes: tokens

```
enter:paragraph[0,11] enter:chunk-text[0,10] enter:data[0,10] exit:data[0,10] exit:chunk-text[0,10] exit:paragraph[0,11] enter:list-unordered[11,13] enter:list-item[11,13] enter:list-item-prefix[11,12] enter:list-item-marker[11,12] exit:list-item-marker[11,12] exit:list-item-prefix[11,12] exit:list-item[11,13] exit:list-unordered[11,13] enter:paragraph[13,16] enter:chunk-text[13,15] enter:data[13,15] exit:data[13,15] exit:chunk-text[13,15] exit:paragraph[13,16] enter:line-ending-blank[16,17] exit:line-ending-blank[16,17] enter:paragraph[17,21] enter:chunk-text[17,20] enter:data[17,20] exit:data[17,20] exit:chunk-text[17,20] exit:paragraph[17,21] end=21
```

## parses: tree

```
Root[0,21]
  children[0]: Definition[0,16] name="r" value="r" url[5,7] title[9,14]
  children[1]: Paragraph[17,21]
    children: LinkReference[17,20] name="r" value="r"
      children: Text[18,19] value="r"
```

## prints {"mode":"beautify"}: code

```
[r]: /u "a&#10;+&#10;b"

[r]
```

## prints {"mode":"copy"}: code

```
[r]: /u "a
+
b"

[r]

```
