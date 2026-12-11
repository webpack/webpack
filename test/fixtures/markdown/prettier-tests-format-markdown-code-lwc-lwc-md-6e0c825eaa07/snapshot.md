## tokenizes: tokens

```
enter:code-fenced[0,72] enter:code-fenced-fence[0,8] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] enter:code-fenced-fence-info[3,7] exit:code-fenced-fence-info[3,7] exit:code-fenced-fence[0,8] enter:code-fenced-value[8,68] exit:code-fenced-value[8,68] enter:code-fenced-fence[68,72] enter:code-fenced-fence-sequence[68,71] exit:code-fenced-fence-sequence[68,71] exit:code-fenced-fence[68,72] exit:code-fenced[0,72] enter:line-ending-blank[72,73] exit:line-ending-blank[72,73] enter:code-fenced[73,145] enter:code-fenced-fence[73,80] enter:code-fenced-fence-sequence[73,76] exit:code-fenced-fence-sequence[73,76] enter:code-fenced-fence-info[76,79] exit:code-fenced-fence-info[76,79] exit:code-fenced-fence[73,80] enter:code-fenced-value[80,141] exit:code-fenced-value[80,141] enter:code-fenced-fence[141,145] enter:code-fenced-fence-sequence[141,144] exit:code-fenced-fence-sequence[141,144] exit:code-fenced-fence[141,145] exit:code-fenced[73,145] end=145
```

## parses: tree

```
Root[0,145]
  children[0]: Code[0,72] name="html" value="<test-this attr={should-be-quoted}>\n    Awesome</test-this>\n" lang[3,7]
  children[1]: Code[73,145] name="lwc" value="<test-this attr={should-NOT-quoted}>\n    Awesome</test-this>\n" lang[76,79]
```

## prints {"mode":"beautify"}: code

````
```html
<test-this attr={should-be-quoted}>
    Awesome</test-this>
```

```lwc
<test-this attr={should-NOT-quoted}>
    Awesome</test-this>
```
````

## prints {"mode":"copy"}: code

````
```html
<test-this attr={should-be-quoted}>
    Awesome</test-this>
```

```lwc
<test-this attr={should-NOT-quoted}>
    Awesome</test-this>
```

````
