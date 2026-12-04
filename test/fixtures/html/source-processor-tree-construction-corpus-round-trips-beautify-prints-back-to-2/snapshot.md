## tokenizes: tokens

```
warning[2,3]:invalid-first-character-of-processing-instruction-target comment[0,3|1,3|0,1]< end=3
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Comment[0,3] value="?#"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[2,3]:invalid-first-character-of-processing-instruction-target warning[3,3]:expected-doctype-but-got-eof
```

## prints {"mode":"minify"}: code

```
<?#>
```

## prints {"mode":"beautify"}: code

```
<?#>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes[0]: Comment[0,3] value="?#"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses {"options":{"scripting":true}}: errors

```
warning[2,3]:invalid-first-character-of-processing-instruction-target warning[3,3]:expected-doctype-but-got-eof
```
