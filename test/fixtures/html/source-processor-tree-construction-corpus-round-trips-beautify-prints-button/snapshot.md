## tokenizes: tokens

```
open[0,8|1,7] open[8,16|9,15] end=16
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,8] name="button" name[1,7] content[8,8] startTag[0,8]
      childNodes[1]: Element[8,16] name="button" name[9,15] content[16,16] startTag[8,16]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[8,16]:unexpected-start-tag-implies-end-tag warning[16,16]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<button></button><button></button>
```

## prints {"mode":"beautify"}: code

```
<button></button><button></button>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,8] name="button" name[1,7] content[8,8] startTag[0,8]
      childNodes[1]: Element[8,16] name="button" name[9,15] content[16,16] startTag[8,16]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[8,16]:unexpected-start-tag-implies-end-tag warning[16,16]:expected-closing-tag-but-got-eof
```
