## tokenizes: tokens

```
enter:code-fenced[0,22] enter:code-fenced-fence[0,13] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] enter:code-fenced-fence-info[3,12] exit:code-fenced-fence-info[3,12] exit:code-fenced-fence[0,13] enter:code-fenced-value[13,18] exit:code-fenced-value[13,18] enter:code-fenced-fence[18,22] enter:code-fenced-fence-sequence[18,21] exit:code-fenced-fence-sequence[18,21] exit:code-fenced-fence[18,22] exit:code-fenced[0,22] end=22
```

## parses: tree

```
Root[0,22]
  children: Code[0,22] name="foo+bar" value="code\n" lang[4,12]
```

## prints {"mode":"beautify"}: code

````
```foo+bar
code
```
````

## prints {"mode":"copy"}: code

````
``` foo\+bar
code
```

````
