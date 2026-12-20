## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[14,20] {[23,24] name[29,38] ([38,39] )[39,40] ;[40,41] }[44,45] }[46,47] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: ClassDeclaration[0,47]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,47]
      body: StaticBlock[14,45]
        body: ExpressionStatement[29,41]
          expression: CallExpression[29,40]
            callee: Identifier[29,38] name="something"
```

## prints {"mode":"beautify"}: code

```
class Foo {
  static {
    something();
  }
}
```

## prints {"mode":"minify"}: code

```
class Foo{static{something()}}
```

## prints {"mode":"copy"}: code

```
class Foo {
  static
  {
    something();
  }
}

```
