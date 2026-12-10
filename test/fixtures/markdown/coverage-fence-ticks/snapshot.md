## tokenizes: tokens

```
enter:code-fenced[0,11] enter:code-fenced-fence[0,4] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] exit:code-fenced-fence[0,4] enter:code-fenced-value[4,7] exit:code-fenced-value[4,7] enter:code-fenced-fence[7,11] enter:code-fenced-fence-sequence[7,10] exit:code-fenced-fence-sequence[7,10] exit:code-fenced-fence[7,11] exit:code-fenced[0,11] end=11
```

## parses: tree

```
Root[0,11]
  children: Code[0,11] value="``\n"
```

## prints {"mode":"minify"}: code

````
```
``
```
````

## prints {"mode":"beautify"}: code

````
```
``
```
````
