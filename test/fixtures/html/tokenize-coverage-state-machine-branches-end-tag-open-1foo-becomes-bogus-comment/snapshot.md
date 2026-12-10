## tokenizes: tokens

```
warning[3,4]:invalid-first-character-of-tag-name text[0,1] comment[1,8|3,7|1,3]</ text[8,9] end=9
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,1] value="a"
      childNodes[1]: Comment[1,8] value="1bar"
      childNodes[2]: Text[8,9] value="b"
```

## parses: errors

```
warning[3,4]:invalid-first-character-of-tag-name warning[0,1]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
a</1bar>b
```

## prints {"mode":"minify"}: code

```
ab
```
