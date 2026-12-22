## tokenizes: tokens

```
enter:paragraph[0,14] enter:chunk-text[0,13] enter:data[0,13] exit:data[0,13] exit:chunk-text[0,13] exit:paragraph[0,14] enter:list-unordered[14,21] enter:list-item[14,21] enter:list-item-prefix[17,18] enter:list-item-marker[17,18] exit:list-item-marker[17,18] exit:list-item-prefix[17,18] enter:chunk-text[19,20] enter:data[19,20] exit:data[19,20] exit:chunk-text[19,20] exit:list-item[14,21] exit:list-unordered[14,21] enter:line-ending-blank[21,22] exit:line-ending-blank[21,22] enter:paragraph[22,44] enter:chunk-text[22,43] enter:data[22,43] exit:data[22,43] exit:chunk-text[22,43] exit:paragraph[22,44] enter:line-ending-blank[44,45] exit:line-ending-blank[44,45] enter:paragraph[45,158] enter:chunk-text[45,157] enter:data[45,157] exit:data[45,157] exit:chunk-text[45,157] exit:paragraph[45,158] end=158
```

## parses: tree

```
Root[0,158]
  children[0]: Definition[0,14] name="linkme-3" value="linkme-3" url[12,13]
  children[1]: List[14,21]
    children: ListItem[14,21]
      children: Paragraph[19,21]
        children: Text[19,20] value="a"
  children[2]: Definition[22,36] name="linkme-4" value="linkme-4" url[34,35]
  children[3]: Paragraph[36,44]
    children: Text[40,43] value="- b"
  children[4]: Paragraph[45,158]
    children: Text[45,157] value="List can interrupt the paragraph at the start of a link definition if it starts with three spaces, but not four."
```

## prints {"mode":"beautify"}: code

```
[linkme-3]: a

- a

[linkme-4]: a

\- b

List can interrupt the paragraph at the start of a link definition if it starts with three spaces, but not four.
```

## prints {"mode":"copy"}: code

```
[linkme-3]: a
   - a

[linkme-4]: a
    - b

List can interrupt the paragraph at the start of a link definition if it starts with three spaces, but not four.

```
