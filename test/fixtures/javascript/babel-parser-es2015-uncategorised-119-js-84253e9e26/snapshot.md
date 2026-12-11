## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[9,12] ([12,13] name[13,14] )[14,15] {[16,17] }[17,18] ;[18,19] }[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ClassDeclaration[0,20]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,20]
      body: MethodDefinition[9,18] kind="method"
        key: Identifier[9,12] name="set"
        value: FunctionExpression[12,18]
          params: Identifier[13,14] name="v"
          body: BlockStatement[16,18]
```

## prints {"mode":"beautify"}: code

```
class A {
  set(v) {}
}
```

## prints {"mode":"minify"}: code

```
class A{set(v){}}
```

## prints {"mode":"copy"}: code

```
class A {set(v) {};}
```
