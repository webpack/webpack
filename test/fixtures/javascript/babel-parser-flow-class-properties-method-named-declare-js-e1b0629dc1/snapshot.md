## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,19] ([19,20] )[20,21] {[22,23] }[23,24] }[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ClassDeclaration[0,26]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,26]
      body: MethodDefinition[12,24] kind="method"
        key: Identifier[12,19] name="declare"
        value: FunctionExpression[19,24]
          body: BlockStatement[22,24]
```

## prints {"mode":"beautify"}: code

```
class A {
  declare() {}
}
```

## prints {"mode":"minify"}: code

```
class A{declare(){}}
```

## prints {"mode":"copy"}: code

```
class A {
  declare() {}
}

```
