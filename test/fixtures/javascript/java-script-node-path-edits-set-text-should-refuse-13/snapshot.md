## tokenizes: tokens

```
class[0,5] name[6,7] {[7,8] name[8,9] ([9,10] )[10,11] {[11,12] }[12,13] }[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ClassDeclaration[0,14]
    id: Identifier[6,7] name="A"
    body: ClassBody[7,14]
      body: MethodDefinition[8,13] kind="method"
        key: Identifier[8,9] name="a"
        value: FunctionExpression[9,13]
          body: BlockStatement[11,13]
```

## prints {"mode":"beautify"}: code

```
class A {
  a() {}
}
```

## prints {"mode":"minify"}: code

```
class A{a(){}}
```

## prints {"mode":"copy"}: code

```
class A{a(){}}
```
