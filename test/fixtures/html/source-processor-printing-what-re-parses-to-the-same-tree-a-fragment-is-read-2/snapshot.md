## tokenizes: tokens

```
open[0,6|1,5] warning[7,7]:eof-before-tag-name text[6,7] end=7
```

## parses: tree

```
Document[0,7]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,7] name="form" name[1,5] content[6,7] startTag[0,6]
        childNodes: Text[6,7] value="<"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[7,7]:eof-before-tag-name warning[7,7]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<form>&lt;</form>
```

## prints {"mode":"minify"}: code

```
<form><</form>
```

## prints {"mode":"beautify","fragmentContext":"style"}: code

```
<form><
```

## prints {"mode":"minify","fragmentContext":"style"}: code

```
<form><
```

## parses {"options":{"fragmentContext":"style","scripting":true}}: tree

```
Document[0,7]
  childNodes: Element[0,0] name="html"
    childNodes: Text[0,7] value="<form><"
```

## parses {"options":{"fragmentContext":"style","scripting":true}}: errors

```
warning[7,7]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"copy"}: code

```
<form><
```
