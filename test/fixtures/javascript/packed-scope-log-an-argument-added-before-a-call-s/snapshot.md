## tokenizes: tokens

```
new[0,3] name[4,10] ([10,11] new[11,14] name[15,18] ([18,19] string[19,27|20,26]="./w.js" ,[27,28] import[29,35] .[35,36] name[36,40] .[40,41] name[41,44] )[44,45] )[45,46] ;[46,47] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: ExpressionStatement[0,47]
    expression: NewExpression[0,46]
      callee: Identifier[4,10] name="Worker"
      arguments: NewExpression[11,45]
        callee: Identifier[15,18] name="URL"
        arguments[0]: Literal[19,27] value="./w.js" raw="\"./w.js\""
        arguments[1]: MemberExpression[29,44]
          object: MetaProperty[29,40]
            meta: Identifier[29,35] name="import"
            property: Identifier[36,40] name="meta"
          property: Identifier[41,44] name="url"
```

## prints {"mode":"beautify"}: code

```
new Worker(new URL("./w.js", import.meta.url));
```

## prints {"mode":"minify"}: code

```
new Worker(new URL("./w.js",import.meta.url));
```

## prints {"mode":"copy"}: code

```
new Worker(new URL("./w.js", import.meta.url));

```
