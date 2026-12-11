## tokenizes: tokens

```
enter:code-fenced[0,46] enter:code-fenced-fence[0,7] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] enter:code-fenced-fence-info[3,6] exit:code-fenced-fence-info[3,6] exit:code-fenced-fence[0,7] enter:code-fenced-value[7,42] exit:code-fenced-value[7,42] enter:code-fenced-fence[42,46] enter:code-fenced-fence-sequence[42,45] exit:code-fenced-fence-sequence[42,45] exit:code-fenced-fence[42,46] exit:code-fenced[0,46] end=46
```

## parses: tree

```
Root[0,46]
  children: Code[0,46] name="tsx" value="const test = <T,>(value: T) => {};\n" lang[3,6]
```

## prints {"mode":"beautify"}: code

````
```tsx
const test = <T,>(value: T) => {};
```
````

## prints {"mode":"copy"}: code

````
```tsx
const test = <T,>(value: T) => {};
```

````
