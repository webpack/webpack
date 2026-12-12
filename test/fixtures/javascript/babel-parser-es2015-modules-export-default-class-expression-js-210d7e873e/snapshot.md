## tokenizes: tokens

```
export[0,6] default[7,14] ([15,16] class[16,21] name[22,25] {[26,27] }[27,28] )[28,29] ;[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ExportDefaultDeclaration[0,30]
    declaration: ClassExpression[16,28]
      id: Identifier[22,25] name="Foo"
      body: ClassBody[26,28]
```

## prints {"mode":"beautify"}: code

```
export default (class Foo {});
```

## prints {"mode":"minify"}: code

```
export default(class Foo{});
```

## prints {"mode":"copy"}: code

```
export default (class Foo {});

```
