## tokenizes: tokens

```
name[0,3] :[3,4] if[5,7] ([8,9] true[9,13] )[13,14] break[15,20] name[21,24] ;[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: LabeledStatement[0,25]
    label: Identifier[0,3] name="foo"
    body: IfStatement[5,25]
      test: Literal[9,13] value=true raw="true"
      consequent: BreakStatement[15,25]
        label: Identifier[21,24] name="foo"
```

## prints {"mode":"beautify"}: code

```
foo: if (true) break foo;
```

## prints {"mode":"minify"}: code

```
foo:if(true)break foo;
```
