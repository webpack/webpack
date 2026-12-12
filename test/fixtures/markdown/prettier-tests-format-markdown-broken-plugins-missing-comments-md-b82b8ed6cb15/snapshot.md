## tokenizes: tokens

```
enter:code-fenced[0,67] enter:code-fenced-fence[0,23] enter:code-fenced-fence-sequence[0,6] exit:code-fenced-fence-sequence[0,6] enter:code-fenced-fence-info[6,22] exit:code-fenced-fence-info[6,22] exit:code-fenced-fence[0,23] enter:code-fenced-value[23,60] exit:code-fenced-value[23,60] enter:code-fenced-fence[60,67] enter:code-fenced-fence-sequence[60,66] exit:code-fenced-fence-sequence[60,66] exit:code-fenced-fence[60,67] exit:code-fenced[0,67] end=67
```

## parses: tree

```
Root[0,67]
  children: Code[0,67] name="missing-comments" value="        This should not be replaced.\n" lang[6,22]
```

## prints {"mode":"beautify"}: code

````
```missing-comments
        This should not be replaced.
```
````

## prints {"mode":"copy"}: code

```````
``````missing-comments
        This should not be replaced.
``````

```````
