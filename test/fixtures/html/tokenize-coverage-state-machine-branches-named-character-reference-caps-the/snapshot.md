## tokenizes: tokens

```
text[0,51] end=51
```

## parses: tree

```
Document[0,51]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,51] value="&aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
```

## parses: errors

```
warning[0,51]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
&amp;aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
```

## prints {"mode":"minify"}: code

```
&aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
```

## prints {"mode":"copy"}: code

```
&aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
```
