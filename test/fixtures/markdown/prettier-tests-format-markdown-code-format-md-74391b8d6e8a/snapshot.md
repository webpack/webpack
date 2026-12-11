## tokenizes: tokens

```
enter:code-fenced[0,69] enter:code-fenced-fence[0,6] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] enter:code-fenced-fence-info[3,5] exit:code-fenced-fence-info[3,5] exit:code-fenced-fence[0,6] enter:code-fenced-value[6,65] exit:code-fenced-value[6,65] enter:code-fenced-fence[65,69] enter:code-fenced-fence-sequence[65,68] exit:code-fenced-fence-sequence[65,68] exit:code-fenced-fence[65,69] exit:code-fenced[0,69] end=69
```

## parses: tree

```
Root[0,69]
  children: Code[0,69] name="js" value="const foo      = 'bar'\n\n\n\n   console     .log(    213    )\n" lang[3,5]
```

## prints {"mode":"beautify"}: code

````
```js
const foo      = 'bar'



   console     .log(    213    )
```
````

## prints {"mode":"copy"}: code

````
```js
const foo      = 'bar'



   console     .log(    213    )
```

````
