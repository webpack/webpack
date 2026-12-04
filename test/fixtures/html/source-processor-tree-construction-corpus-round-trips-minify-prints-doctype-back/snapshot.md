## tokenizes: tokens

```
warning[9,10]:missing-doctype-name doctype[0,10|-1,-1|-1,-1|-1,-1]! end=10
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,10]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[9,10]:missing-doctype-name warning[0,10]:unknown-doctype
```

## prints {"mode":"minify"}: code

```
<!doctype>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,10]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses {"options":{"scripting":true}}: errors

```
warning[9,10]:missing-doctype-name warning[0,10]:unknown-doctype
```
