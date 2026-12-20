## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] name[21,27] name[30,36] name[39,40] ([40,41] )[41,42] {[43,44] }[44,45] }[46,47] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: ClassDeclaration[0,47]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,47]
      body[0]: PropertyDefinition[12,27] static
        key: Identifier[21,27] name="static"
      body[1]: MethodDefinition[30,45] static kind="method"
        key: Identifier[39,40] name="a"
        value: FunctionExpression[40,45]
          body: BlockStatement[43,45]
```

## prints {"mode":"beautify"}: code

```
class C {
  static static;
  static a() {}
}
```

## prints {"mode":"minify"}: code

```
class C{static static;static a(){}}
```

## prints {"mode":"copy"}: code

```
class C {
  static
  static
  static
  a() {}
}

```
