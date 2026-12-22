## tokenizes: tokens

```
enter:block-quote[0,15] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:chunk-text[4,7] enter:data[4,7] exit:data[4,7] exit:chunk-text[4,7] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:block-quote-prefix[9,11] exit:block-quote-prefix[9,11] enter:chunk-text[11,14] enter:data[11,14] exit:data[11,14] exit:chunk-text[11,14] exit:block-quote[0,15] enter:thematic-break[15,19] exit:thematic-break[15,19] end=19
```

## parses: tree

```
Root[0,19]
  children[0]: Blockquote[0,8]
    children: Paragraph[2,8]
      children[0]: Text[2,3] value="a"
      children[1]: Text[3,4] value="\n"
      children[2]: Text[4,7] value="==="
  children[1]: Blockquote[9,15]
    children: List[11,15]
      children: ListItem[11,15]
        children: Paragraph[13,15]
          children: Text[13,14] value="b"
  children[2]: ThematicBreak[15,19]
```

## prints {"mode":"beautify"}: code

```
> a
> \=\=\=

> - b

***
```

## prints {"mode":"copy"}: code

```
> a
===

> - b
---

```
