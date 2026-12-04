## tokenizes: tokens

```
open[0,8|1,7] open[8,15|9,14] end=15
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,8] name="select" name[1,7] content[8,8] startTag[0,8]
      childNodes[1]: Element[8,15] name="input" selfClosing name[9,14] content[15,15] startTag[8,15]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[8,15]:unexpected-input-in-select
```

## prints {"mode":"minify"}: code

```
<select></select><input>
```

## prints {"mode":"beautify"}: code

```
<select></select><input>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,8] name="select" name[1,7] content[8,8] startTag[0,8]
      childNodes[1]: Element[8,15] name="input" selfClosing name[9,14] content[15,15] startTag[8,15]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[8,15]:unexpected-input-in-select
```
