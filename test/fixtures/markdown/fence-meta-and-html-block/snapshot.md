## tokenizes: tokens

```
enter:code-fenced[0,33] enter:code-fenced-fence[0,16] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] enter:code-fenced-fence-info[3,15] exit:code-fenced-fence-info[3,15] exit:code-fenced-fence[0,16] enter:code-fenced-value[16,29] exit:code-fenced-value[16,29] enter:code-fenced-fence[29,33] enter:code-fenced-fence-sequence[29,32] exit:code-fenced-fence-sequence[29,32] exit:code-fenced-fence[29,33] exit:code-fenced[0,33] enter:line-ending-blank[33,34] exit:line-ending-blank[33,34] enter:html-flow[34,53] exit:html-flow[34,53] end=53
```

## parses: tree

```
Root[0,53]
  children[0]: Code[0,33] name="js" value="const x = 1;\n" lang[3,5] meta[6,15]
  children[1]: Html[34,53] value="<div>\nhello\n</div>\n"
```

## prints {"mode":"minify"}: code

````
```js meta here
const x = 1;
```

<div>
hello
</div>
````

## prints {"mode":"beautify"}: code

````
```js meta here
const x = 1;
```

<div>
hello
</div>
````
