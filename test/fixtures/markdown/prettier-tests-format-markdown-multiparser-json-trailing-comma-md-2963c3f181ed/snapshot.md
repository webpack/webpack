## tokenizes: tokens

```
enter:code-fenced[0,31] enter:code-fenced-fence[0,8] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] enter:code-fenced-fence-info[3,7] exit:code-fenced-fence-info[3,7] exit:code-fenced-fence[0,8] enter:code-fenced-value[8,27] exit:code-fenced-value[8,27] enter:code-fenced-fence[27,31] enter:code-fenced-fence-sequence[27,30] exit:code-fenced-fence-sequence[27,30] exit:code-fenced-fence[27,31] exit:code-fenced[0,31] end=31
```

## parses: tree

```
Root[0,31]
  children: Code[0,31] name="json" value="{\n  \"foo\": \"bar\"\n}\n" lang[3,7]
```

## prints {"mode":"beautify"}: code

````
```json
{
  "foo": "bar"
}
```
````

## prints {"mode":"copy"}: code

````
```json
{
  "foo": "bar"
}
```

````
