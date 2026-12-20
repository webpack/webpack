## tokenizes: tokens

```
enter:code-fenced[0,16] enter:code-fenced-fence[0,4] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] exit:code-fenced-fence[0,4] enter:code-fenced-value[4,12] exit:code-fenced-value[4,12] enter:code-fenced-fence[12,16] enter:code-fenced-fence-sequence[12,15] exit:code-fenced-fence-sequence[12,15] exit:code-fenced-fence[12,16] exit:code-fenced[0,16] end=16
```

## parses: tree

```
Root[0,16]
  children: Code[0,16] value="\n\n123\n\n\n"
```

## prints {"mode":"beautify"}: code

````
```


123


```
````

## prints {"mode":"copy"}: code

````
```


123


```

````
