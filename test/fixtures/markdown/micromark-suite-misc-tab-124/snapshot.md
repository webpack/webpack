## tokenizes: tokens

```
enter:code-fenced[0,9] enter:code-fenced-fence[0,5] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] enter:code-fenced-fence-info[3,4] exit:code-fenced-fence-info[3,4] exit:code-fenced-fence[0,5] enter:code-fenced-value[5,9] exit:code-fenced-value[5,9] exit:code-fenced[0,9] error[0,9]:unclosed-code-fence end=9
```

## parses: tree

````
Root[0,9]
  children: Code[0,9] name="x" value="\t```" lang[3,4]
````

## prints {"mode":"beautify"}: code

`````
````x
	```
````
`````

## prints {"mode":"copy"}: code

````
```x
	```
````
