## tokenizes: tokens

```
enter:setext-heading[0,47] enter:chunk-text[0,42] enter:data[0,42] exit:data[0,42] exit:chunk-text[0,42] enter:setext-heading-line[43,47] exit:setext-heading-line[43,47] exit:setext-heading[0,47] enter:paragraph[47,70] enter:chunk-text[47,69] enter:data[47,49] exit:data[47,49] enter:html-text[49,69] exit:html-text[49,69] exit:chunk-text[47,69] exit:paragraph[47,70] end=70
```

## parses: tree

```
Root[0,70]
  children[0]: Heading[0,47] value=2 setext
    children: Text[0,42] value="a <?php this is not a valid processing tag"
  children[1]: Paragraph[47,70]
    children[0]: Text[47,49] value="b "
    children[1]: Html[49,69] value="<?php but this is ?>"
```

## prints {"mode":"beautify"}: code

```
a <?php this is not a valid processing tag
---

b <?php but this is ?>

```

## prints {"mode":"copy"}: code

```
a <?php this is not a valid processing tag
---
b <?php but this is ?>

```
