## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,17] *[18,19] name[22,23] ([23,24] )[24,25] {[25,26] }[26,27] }[28,29] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ClassDeclaration[0,29]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,29]
      body: MethodDefinition[12,27] kind="method"
        key: Identifier[22,23] name="a"
        value: FunctionExpression[23,27] generator async
          body: BlockStatement[25,27]
```

## prints {"mode":"beautify"}: code

```
class A {
  async* a() {}
}
```

## prints {"mode":"minify"}: code

```
class A{async*a(){}}
```

## prints {"mode":"copy"}: code

```
class A {
  async *
  a(){}
}

```
