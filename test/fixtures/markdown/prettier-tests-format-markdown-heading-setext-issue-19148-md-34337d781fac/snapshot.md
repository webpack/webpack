## tokenizes: tokens

```
enter:setext-heading[0,12] enter:chunk-text[0,7] enter:data[0,7] exit:data[0,7] exit:chunk-text[0,7] enter:setext-heading-line[8,12] exit:setext-heading-line[8,12] exit:setext-heading[0,12] end=12
```

## parses: tree

```
Root[0,12]
  children: Heading[0,12] value=2 setext
    children[0]: Text[0,3] value="Foo"
    children[1]: Text[3,4] value="\n"
    children[2]: Text[4,7] value="Bar"
```

## prints {"mode":"beautify"}: code

```
Foo
Bar
---
```

## prints {"mode":"copy"}: code

```
Foo
Bar
---

```
