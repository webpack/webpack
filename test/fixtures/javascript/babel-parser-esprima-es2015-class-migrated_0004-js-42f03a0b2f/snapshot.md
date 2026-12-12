## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[9,10] ([10,11] )[11,12] {[12,13] }[13,14] }[14,15] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ClassDeclaration[0,15]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,15]
      body: MethodDefinition[9,14] kind="method"
        key: Identifier[9,10] name="a"
        value: FunctionExpression[10,14]
          body: BlockStatement[12,14]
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
class A {a(){}}

```
