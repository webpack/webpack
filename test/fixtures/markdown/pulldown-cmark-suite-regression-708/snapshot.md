## tokenizes: tokens

```
enter:paragraph[0,17] enter:chunk-text[0,16] enter:data[0,12] exit:data[0,12] enter:data[12,16] exit:data[12,16] exit:chunk-text[0,16] exit:paragraph[0,17] enter:line-ending-blank[17,18] exit:line-ending-blank[17,18] enter:paragraph[18,58] enter:chunk-text[18,57] enter:data[18,57] exit:data[18,57] exit:chunk-text[18,57] exit:paragraph[18,58] enter:list-unordered[58,74] enter:list-item[58,66] enter:list-item-prefix[58,59] enter:list-item-marker[58,59] exit:list-item-marker[58,59] exit:list-item-prefix[58,59] enter:chunk-text[60,65] enter:data[60,65] exit:data[60,65] exit:chunk-text[60,65] exit:list-item[58,66] enter:list-item[66,74] enter:list-item-prefix[66,67] enter:list-item-marker[66,67] exit:list-item-marker[66,67] exit:list-item-prefix[66,67] enter:chunk-text[68,73] enter:data[68,73] exit:data[68,73] exit:chunk-text[68,73] exit:list-item[66,74] exit:list-unordered[58,74] enter:line-ending-blank[74,75] exit:line-ending-blank[74,75] enter:paragraph[75,87] enter:chunk-text[75,86] enter:data[75,86] exit:data[75,86] exit:chunk-text[75,86] exit:paragraph[75,87] end=87
```

## parses: tree

```
Root[0,87]
  children[0]: Paragraph[0,17]
    children[0]: Text[0,12] value="Lorem ipsum."
    children[1]: LinkReference[12,16] name="^a" value="^a"
      children: Text[13,15] value="^a"
  children[1]: Paragraph[18,58]
    children: Text[18,57] value="An unordered list before the footnotes:"
  children[2]: List[58,74]
    children[0]: ListItem[58,66]
      children: Paragraph[60,66]
        children: Text[60,65] value="Ipsum"
    children[1]: ListItem[66,74]
      children: Paragraph[68,74]
        children: Text[68,73] value="Lorem"
  children[3]: Definition[75,87] name="^a" value="^a" url[81,86]
```

## prints {"mode":"beautify"}: code

```
Lorem ipsum.[^a]

An unordered list before the footnotes:

* Ipsum
* Lorem

[^a]: Cool.
```

## prints {"mode":"copy"}: code

```
Lorem ipsum.[^a]

An unordered list before the footnotes:
* Ipsum
* Lorem

[^a]: Cool.

```
