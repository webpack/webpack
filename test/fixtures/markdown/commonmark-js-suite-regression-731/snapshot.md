## tokenizes: tokens

```
enter:setext-heading[0,15] enter:chunk-text[0,10] enter:data[0,10] exit:data[0,10] exit:chunk-text[0,10] enter:setext-heading-line[11,15] exit:setext-heading-line[11,15] exit:setext-heading[0,15] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:paragraph[16,20] enter:chunk-text[16,19] enter:data[16,19] exit:data[16,19] exit:chunk-text[16,19] exit:paragraph[16,20] end=20
```

## parses: tree

```
Root[0,20]
  children[0]: Definition[0,7] name="a" value="a" url[5,6]
  children[1]: Heading[7,15] value=2 setext
    children: Text[7,10] value="Foo"
  children[2]: Paragraph[16,20]
    children: LinkReference[16,19] name="a" value="a"
      children: Text[17,18] value="a"
```

## prints {"mode":"beautify"}: code

```
[a]: b

Foo
---

[a]
```

## prints {"mode":"copy"}: code

```
[a]: b
Foo
---

[a]

```
