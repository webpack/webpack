## tokenizes: tokens

```
warning[2,2]:eof-before-tag-name text[0,2] end=2
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,2] value="</"
```

## parses: errors

```
warning[2,2]:eof-before-tag-name warning[0,2]:expected-doctype-but-got-chars
```

## prints {"mode":"minify"}: code

```
&lt;/
```

## prints {"mode":"beautify"}: code

```
&lt;/
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,2] value="</"
```

## parses {"options":{"scripting":true}}: errors

```
warning[2,2]:eof-before-tag-name warning[0,2]:expected-doctype-but-got-chars
```
