## tokenizes: tokens

```
enter:paragraph[0,17] enter:chunk-text[0,16] enter:data[0,16] exit:data[0,16] exit:chunk-text[0,16] exit:paragraph[0,17] enter:line-ending-blank[17,18] exit:line-ending-blank[17,18] enter:paragraph[18,46] enter:chunk-text[18,45] enter:data[18,45] exit:data[18,45] exit:chunk-text[18,45] exit:paragraph[18,46] end=46
```

## parses: tree

```
Root[0,46]
  children[0]: Paragraph[0,17]
    children: Text[0,16] value="\\www.a.b;www.a.b"
  children[1]: Paragraph[18,46]
    children: Text[18,45] value="!www.a.b (www.a.b) *www.a.b"
```

## prints {"mode":"beautify"}: code

```
\www.a.b;www.a.b

!www.a.b (www.a.b) *www.a.b
```

## prints {"mode":"copy"}: code

```
\www.a.b;www.a.b

!www.a.b (www.a.b) *www.a.b

```
