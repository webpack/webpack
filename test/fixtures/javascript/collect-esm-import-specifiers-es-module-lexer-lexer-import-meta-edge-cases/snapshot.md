## tokenizes: tokens

```
comment[7,21|9,21|7,9]// import[28,34] .[34,35] name[43,47] comment[54,72|56,72|54,56]// name[79,80] .[80,81] import[88,94] .[94,95] name[104,108] end=113
```

## parses: tree

```
Program[0,113] sourceType="module"
  body[0]: ExpressionStatement[28,47]
    expression: MetaProperty[28,47]
      meta: Identifier[28,34] name="import"
      property: Identifier[43,47] name="meta"
  body[1]: ExpressionStatement[79,108]
    expression: MemberExpression[79,108]
      object: MemberExpression[79,94]
        object: Identifier[79,80] name="a"
        property: Identifier[88,94] name="import"
      property: Identifier[104,108] name="meta"
```

## prints {"mode":"beautify"}: code

```
import.meta;
a.import.meta;
```

## prints {"mode":"minify"}: code

```
import.meta;a.import.meta;
```

## prints {"mode":"copy"}: code

```

      // Import meta
      import.
       meta
      // Not import meta
      a.
      import.
        meta
    
```
