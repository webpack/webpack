## tokenizes: tokens

```
name[0,3] :[3,4] var[5,8] name[9,12] ;[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: LabeledStatement[0,13]
    label: Identifier[0,3] name="foo"
    body: VariableDeclaration[5,13] kind="var"
      declarations: VariableDeclarator[9,12]
        id: Identifier[9,12] name="bar"
```

## prints {"mode":"beautify"}: code

```
foo: var bar;
```

## prints {"mode":"minify"}: code

```
foo:var bar;
```

## prints {"mode":"copy"}: code

```
foo: var bar;

```
