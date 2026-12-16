## tokenizes: tokens

```
warning[0,6]:end-tag-with-trailing-solidus close[0,6|2,4] end=6
```

## parses: tree

```
Document[0,6]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,6] name="br" selfClosing name[1,4] content[6,6]
```

## parses: errors

```
warning[0,6]:end-tag-with-trailing-solidus warning[0,6]:expected-doctype-but-got-end-tag warning[0,6]:unexpected-end-tag-treated-as
```

## prints {"mode":"beautify"}: code

```
<br />
```

## prints {"mode":"copy"}: code

```
</br/>
```

## prints {"mode":"minify"}: code

```
<br>
```
