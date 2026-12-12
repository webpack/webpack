## tokenizes: tokens

```
close[0,4|2,3] warning[4,5]:unexpected-null-character text[4,6] end=6
```

## parses: tree

```
Document[0,6]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[4,6] value="a"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-end-tag warning[0,4]:unexpected-end-tag-before-html warning[4,5]:unexpected-null-character warning[4,5]:invalid-codepoint
```

## prints {"mode":"beautify"}: code

```
a
```

## prints {"mode":"minify","fragmentContext":"style"}: code

```
"</x>\u0000a"
```

## prints {"mode":"copy"}: code

```
"</x>\u0000a"
```
