## tokenizes: tokens

```
enter:code-fenced[0,45] enter:code-fenced-fence[0,6] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] enter:code-fenced-fence-info[3,5] exit:code-fenced-fence-info[3,5] exit:code-fenced-fence[0,6] enter:code-fenced-value[6,41] exit:code-fenced-value[6,41] enter:code-fenced-fence[41,45] enter:code-fenced-fence-sequence[41,44] exit:code-fenced-fence-sequence[41,44] exit:code-fenced-fence[41,45] exit:code-fenced[0,45] enter:line-ending-blank[45,46] exit:line-ending-blank[45,46] enter:code-fenced[46,99] enter:code-fenced-fence[46,60] enter:code-fenced-fence-sequence[46,49] exit:code-fenced-fence-sequence[46,49] enter:code-fenced-fence-info[49,59] exit:code-fenced-fence-info[49,59] exit:code-fenced-fence[46,60] enter:code-fenced-value[60,95] exit:code-fenced-value[60,95] enter:code-fenced-fence[95,99] enter:code-fenced-fence-sequence[95,98] exit:code-fenced-fence-sequence[95,98] exit:code-fenced-fence[95,99] exit:code-fenced[46,99] end=99
```

## parses: tree

```
Root[0,99]
  children[0]: Code[0,45] name="ts" value="const test = <T,>(value: T) => {};\n" lang[3,5]
  children[1]: Code[46,99] name="typescript" value="const test = <T,>(value: T) => {};\n" lang[49,59]
```

## prints {"mode":"beautify"}: code

````
```ts
const test = <T,>(value: T) => {};
```

```typescript
const test = <T,>(value: T) => {};
```
````

## prints {"mode":"copy"}: code

````
```ts
const test = <T,>(value: T) => {};
```

```typescript
const test = <T,>(value: T) => {};
```

````
