## tokenizes: tokens

```
export[0,6] default[7,14] ([15,16] class[16,21] name[22,28] {[29,30] }[30,31] )[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExportDefaultDeclaration[0,32]
    declaration: ClassExpression[16,31]
      id: Identifier[22,28] name="foobar"
      body: ClassBody[29,31]
```

## prints {"mode":"beautify"}: code

```
export default (class foobar {});
```

## prints {"mode":"minify"}: code

```
export default(class foobar{});
```

## prints {"mode":"copy"}: code

```
export default (class foobar {})

```
