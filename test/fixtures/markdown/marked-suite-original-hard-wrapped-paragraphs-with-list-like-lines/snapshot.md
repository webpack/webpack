## tokenizes: tokens

```
enter:paragraph[0,39] enter:chunk-text[0,38] enter:data[0,38] exit:data[0,38] exit:chunk-text[0,38] exit:paragraph[0,39] enter:list-ordered[39,158] enter:list-item[39,158] enter:list-item-prefix[39,41] enter:list-item-value[39,40] exit:list-item-value[39,40] enter:list-item-marker[40,41] exit:list-item-marker[40,41] exit:list-item-prefix[39,41] enter:chunk-text[42,75] enter:data[42,75] exit:data[42,75] exit:chunk-text[42,75] enter:chunk-text[76,110] enter:data[76,110] exit:data[76,110] exit:chunk-text[76,110] enter:chunk-text[111,146] enter:data[111,146] exit:data[111,146] exit:chunk-text[111,146] enter:chunk-text[147,157] enter:data[147,157] exit:data[147,157] exit:chunk-text[147,157] exit:list-item[39,158] exit:list-ordered[39,158] enter:line-ending-blank[158,159] exit:line-ending-blank[158,159] enter:paragraph[159,185] enter:chunk-text[159,184] enter:data[159,184] exit:data[159,184] exit:chunk-text[159,184] exit:paragraph[159,185] enter:list-unordered[185,197] enter:list-item[185,197] enter:list-item-prefix[185,186] enter:list-item-marker[185,186] exit:list-item-marker[185,186] exit:list-item-prefix[185,186] enter:chunk-text[187,196] enter:data[187,196] exit:data[187,196] exit:chunk-text[187,196] exit:list-item[185,197] exit:list-unordered[185,197] end=197
```

## parses: tree

```
Root[0,197]
  children[0]: Paragraph[0,158]
    children[0]: Text[0,38] value="In Markdown 1.0.0 and earlier. Version"
    children[1]: Text[38,39] value="\n"
    children[2]: Text[39,75] value="8. This line turns into a list item."
    children[3]: Text[75,76] value="\n"
    children[4]: Text[76,110] value="Because a hard-wrapped line in the"
    children[5]: Text[110,111] value="\n"
    children[6]: Text[111,146] value="middle of a paragraph looked like a"
    children[7]: Text[146,147] value="\n"
    children[8]: Text[147,157] value="list item."
  children[1]: Paragraph[159,185]
    children: Text[159,184] value="Here's one with a bullet."
  children[2]: List[185,197]
    children: ListItem[185,197]
      children: Paragraph[187,197]
        children: Text[187,196] value="criminey."
```

## prints {"mode":"beautify"}: code

```
In Markdown 1.0.0 and earlier. Version
8. This line turns into a list item.
Because a hard-wrapped line in the
middle of a paragraph looked like a
list item.

Here's one with a bullet.

* criminey.
```

## prints {"mode":"copy"}: code

```
In Markdown 1.0.0 and earlier. Version
8. This line turns into a list item.
Because a hard-wrapped line in the
middle of a paragraph looked like a
list item.

Here's one with a bullet.
* criminey.

```
