## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[9,18] ([18,19] )[19,20] {[20,21] }[21,22] }[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ClassDeclaration[0,23]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,23]
      body: MethodDefinition[9,22] kind="method"
        key: Identifier[9,18] name="prototype"
        value: FunctionExpression[18,22]
          body: BlockStatement[20,22]
```

## prints {"mode":"beautify"}: code

```
class A {
  prototype() {}
}
```

## prints {"mode":"minify"}: code

```
class A{prototype(){}}
```

## prints {"mode":"copy"}: code

```
class A {prototype(){}}

```
