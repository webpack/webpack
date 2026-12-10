## tokenizes: tokens

```
enter:code-fenced[0,12] enter:code-fenced-fence[0,4] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] exit:code-fenced-fence[0,4] enter:code-fenced-value[4,8] exit:code-fenced-value[4,8] enter:code-fenced-fence[8,12] enter:code-fenced-fence-sequence[8,11] exit:code-fenced-fence-sequence[8,11] exit:code-fenced-fence[8,12] exit:code-fenced[0,12] end=12
```

## parses: tree

````
Root[0,12]
  children: Code[0,12] value="```\n"
````

## prints {"mode":"minify"}: code

`````
````
```
````
`````

## prints {"mode":"beautify"}: code

`````
````
```
````
`````
