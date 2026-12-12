## tokenizes: tokens

```
enter:code-fenced[0,162] enter:code-fenced-fence[0,7] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] enter:code-fenced-fence-info[3,6] exit:code-fenced-fence-info[3,6] exit:code-fenced-fence[0,7] enter:code-fenced-value[7,158] exit:code-fenced-value[7,158] enter:code-fenced-fence[158,162] enter:code-fenced-fence-sequence[158,161] exit:code-fenced-fence-sequence[158,161] exit:code-fenced-fence[158,162] exit:code-fenced[0,162] end=162
```

## parses: tree

```
Root[0,162]
  children: Code[0,162] name="jsx" value="const Foo = () => {\n  return (\n    <div>\n      {/*\n        This links to a page that does not yet exist.\n      */}    \n      <hr />\n    </div>\n  );\n};\n" lang[3,6]
```

## prints {"mode":"beautify"}: code

````
```jsx
const Foo = () => {
  return (
    <div>
      {/*
        This links to a page that does not yet exist.
      */}    
      <hr />
    </div>
  );
};
```
````

## prints {"mode":"copy"}: code

````
```jsx
const Foo = () => {
  return (
    <div>
      {/*
        This links to a page that does not yet exist.
      */}    
      <hr />
    </div>
  );
};
```

````
