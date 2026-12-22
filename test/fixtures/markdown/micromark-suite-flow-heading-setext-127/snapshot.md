## tokenizes: tokens

```
enter:paragraph[0,4] enter:chunk-text[0,3] enter:data[0,3] exit:data[0,3] exit:chunk-text[0,3] exit:paragraph[0,4] enter:thematic-break[4,9] exit:thematic-break[4,9] end=9
```

## parses: tree

```
Root[0,9]
  children[0]: Paragraph[0,4]
    children: Text[0,3] value="Foo"
  children[1]: ThematicBreak[4,9]
```

## prints {"mode":"beautify"}: code

```
Foo

***
```

## prints {"mode":"copy"}: code

```
Foo
--- -
```
