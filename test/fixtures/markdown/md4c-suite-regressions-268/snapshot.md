## tokenizes: tokens

```
enter:list-unordered[0,20] enter:list-item[0,20] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:chunk-text[8,15] enter:data[8,15] exit:data[8,15] exit:chunk-text[8,15] enter:chunk-text[16,19] enter:data[16,19] exit:data[16,19] exit:chunk-text[16,19] exit:list-item[0,20] exit:list-unordered[0,20] end=20
```

## parses: tree

```
Root[0,20]
  children: List[0,20]
    children: ListItem[0,20]
      children: Paragraph[2,20]
        children[0]: Text[2,5] value="x|x"
        children[1]: Text[5,6] value="\n"
        children[2]: Text[8,15] value="---|---"
        children[3]: Text[15,16] value="\n"
        children[4]: Text[16,19] value="x|x"
```

## prints {"mode":"beautify"}: code

```
* x|x
  ---|---
  x|x
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
* | x | x |
  | --- | --- |

x|x
```

## prints {"mode":"copy"}: code

```
* x|x
  ---|---
x|x

```
