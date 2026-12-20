## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] [[9,10] name[10,11] ][11,12] ([12,13] )[13,14] {[15,16] }[16,17] }[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ClassDeclaration[0,18]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,18]
      body: MethodDefinition[9,17] computed kind="method"
        key: Identifier[10,11] name="x"
        value: FunctionExpression[12,17]
          body: BlockStatement[15,17]
```

## prints {"mode":"beautify"}: code

```
class A {
  [x]() {}
}
```

## prints {"mode":"minify"}: code

```
class A{[x](){}}
```

## prints {"mode":"copy"}: code

```
class A {[x]() {}}
```
