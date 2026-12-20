## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[9,12] name[13,14] ([14,15] name[15,16] )[16,17] {[18,19] }[19,20] }[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ClassDeclaration[0,21]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,21]
      body: MethodDefinition[9,20] kind="set"
        key: Identifier[13,14] name="a"
        value: FunctionExpression[14,20]
          params: Identifier[15,16] name="v"
          body: BlockStatement[18,20]
```

## prints {"mode":"beautify"}: code

```
class A {
  set a(v) {}
}
```

## prints {"mode":"minify"}: code

```
class A{set a(v){}}
```

## prints {"mode":"copy"}: code

```
class A {set a(v) {}}
```
