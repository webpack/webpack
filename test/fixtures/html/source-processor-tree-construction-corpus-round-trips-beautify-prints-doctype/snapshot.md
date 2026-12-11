## tokenizes: tokens

```
doctype[0,14|10,13|-1,-1|-1,-1] text[14,19] end=19
```

## parses: tree

```
Document[0,19]
  childNodes[0]: Doctype[0,14] name="..."
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[14,19] value="Hello"
```

## parses: errors

```
warning[0,14]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE ...>Hello
```

## prints {"mode":"minify"}: code

```
<!doctype ...>Hello
```
