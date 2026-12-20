## tokenizes: tokens

```
enter:paragraph[0,10] enter:chunk-text[0,9] enter:data[0,9] exit:data[0,9] exit:chunk-text[0,9] exit:paragraph[0,10] enter:line-ending-blank[10,11] exit:line-ending-blank[10,11] enter:paragraph[11,20] enter:chunk-text[11,19] enter:data[11,19] exit:data[11,19] exit:chunk-text[11,19] exit:paragraph[11,20] end=20
```

## parses: tree

```
Root[0,20]
  children[0]: Paragraph[0,10]
    children: Text[0,9] value="a@b.test2"
  children[1]: Paragraph[11,20]
    children: Text[11,19] value="a@b.test"
```

## prints {"mode":"beautify"}: code

```
a@b.test2

a@b.test
```

## prints {"mode":"copy"}: code

```
a@b.test2

a@b.test

```

## parses {"entry":"parseMarkdown","options":{"dialect":"gfm"}}: tree

```
Root[0,20]
  children[0]: Paragraph[0,10]
    children: Text[0,9] value="a@b.test2"
  children[1]: Paragraph[11,20]
    children: Link[11,19] autolink email url="mailto:a@b.test"
      children: Text[11,19] value="a@b.test"
```
