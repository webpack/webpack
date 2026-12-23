## tokenizes: tokens

```
enter:setext-heading[0,10] enter:chunk-text[0,4] enter:data[0,1] exit:data[0,1] enter:data[1,4] exit:data[1,4] exit:chunk-text[0,4] enter:setext-heading-line[5,10] exit:setext-heading-line[5,10] exit:setext-heading[0,10] enter:paragraph[10,11] enter:chunk-text[10,11] enter:data[10,11] exit:data[10,11] exit:chunk-text[10,11] exit:paragraph[10,11] end=11
```

## parses: tree

```
Root[0,11]
  children[0]: Heading[0,10] value=2 setext
    children[0]: Text[0,1] value="`"
    children[1]: Text[1,4] value="Foo"
  children[1]: Paragraph[10,11]
    children: Text[10,11] value="`"
```

## prints {"mode":"beautify"}: code

```
`Foo
---

`
```

## prints {"mode":"copy"}: code

```
`Foo
----
`
```
