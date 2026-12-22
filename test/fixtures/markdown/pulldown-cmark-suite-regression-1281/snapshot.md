## tokenizes: tokens

```
enter:paragraph[0,2] enter:chunk-text[0,1] enter:data[0,1] exit:data[0,1] exit:chunk-text[0,1] exit:paragraph[0,2] enter:list-unordered[2,4] enter:list-item[2,4] enter:list-item-prefix[2,3] enter:list-item-marker[2,3] exit:list-item-marker[2,3] exit:list-item-prefix[2,3] exit:list-item[2,4] exit:list-unordered[2,4] enter:paragraph[4,6] enter:chunk-text[4,5] enter:data[4,5] exit:data[4,5] exit:chunk-text[4,5] exit:paragraph[4,6] end=6
```

## parses: tree

```
Root[0,6]
  children: Paragraph[0,6]
    children[0]: Text[0,1] value=";"
    children[1]: Text[1,2] value="\n"
    children[2]: Text[2,3] value="*"
    children[3]: Text[3,4] value="\n"
    children[4]: Text[4,5] value="%"
```

## prints {"mode":"beautify"}: code

```
;
*
%
```

## prints {"mode":"copy"}: code

```
;
*
%

```
