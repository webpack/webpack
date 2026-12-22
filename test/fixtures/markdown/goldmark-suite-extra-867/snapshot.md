## tokenizes: tokens

```
enter:list-unordered[0,2] enter:list-item[0,2] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] exit:list-item[0,2] exit:list-unordered[0,2] enter:paragraph[2,13] enter:chunk-text[2,12] enter:data[2,12] exit:data[2,12] exit:chunk-text[2,12] exit:paragraph[2,13] end=13
```

## parses: tree

```
Root[0,13]
  children[0]: List[0,2]
    children: ListItem[0,2]
  children[1]: Paragraph[2,13]
    children[0]: Text[2,8] value="\\t ~~~"
    children[1]: Text[8,9] value="\n"
    children[2]: Text[9,12] value="\\t0"
```

## prints {"mode":"beautify"}: code

```
* 

\t ~~~
\t0
```

## prints {"mode":"copy"}: code

```
*
\t ~~~
\t0

```
