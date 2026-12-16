## tokenizes: tokens

```
export[0,6] default[7,14] new[15,18] name[19,22] ([22,23] )[23,24] ;[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExportDefaultDeclaration[0,25]
    declaration: NewExpression[15,24]
      callee: Identifier[19,22] name="Foo"
```

## prints {"mode":"beautify"}: code

```
export default new Foo();
```

## prints {"mode":"copy"}: code

```
export default new Foo();

```

## prints {"mode":"minify"}: code

```
export default new Foo;
```
