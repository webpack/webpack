## tokenizes: tokens

```
enter:code-fenced[0,10] enter:code-fenced-fence[0,4] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] exit:code-fenced-fence[0,4] enter:code-fenced-value[4,6] exit:code-fenced-value[4,6] enter:code-fenced-fence[6,10] enter:code-fenced-fence-sequence[6,9] exit:code-fenced-fence-sequence[6,9] exit:code-fenced-fence[6,10] exit:code-fenced[0,10] end=10
```

## parses: tree

```
Root[0,10]
  children: Code[0,10] value="�\n"
```

## prints {"mode":"beautify"}: code

````
```
�
```
````

## prints {"mode":"copy"}: code

````
```
\u0000
```

````
