## tokenizes: tokens

```
enter:paragraph[0,209] enter:chunk-text[0,208] enter:data[0,167] exit:data[0,167] enter:data[167,168] exit:data[167,168] enter:data[168,208] exit:data[168,208] exit:chunk-text[0,208] exit:paragraph[0,209] end=209
```

## parses: tree

```
Root[0,209]
  children: Paragraph[0,209]
    children[0]: Text[0,96] value="If I have some markdown text, it should be wrapped properly at the character limit for markdown."
    children[1]: Text[96,97] value="\n"
    children[2]: Text[97,208] value="However, if I have a link that overflows the end of line it should be [[wrapped as a single entity]] like this."
```

## prints {"mode":"beautify"}: code

```
If I have some markdown text, it should be wrapped properly at the character limit for markdown.
However, if I have a link that overflows the end of line it should be [[wrapped as a single entity]] like this.
```

## prints {"mode":"copy"}: code

```
If I have some markdown text, it should be wrapped properly at the character limit for markdown.
However, if I have a link that overflows the end of line it should be [[wrapped as a single entity]] like this.

```
