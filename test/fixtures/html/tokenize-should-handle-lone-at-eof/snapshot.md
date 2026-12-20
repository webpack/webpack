## tokenizes: tokens

```
warning[6,6]:eof-before-tag-name text[0,6] end=6
```

## parses: tree

```
Document[0,6]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,6] value="hello<"
```

## parses: errors

```
warning[6,6]:eof-before-tag-name warning[0,6]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
hello&lt;
```

## prints {"mode":"minify"}: code

```
hello<
```

## prints {"mode":"copy"}: code

```
hello<
```
