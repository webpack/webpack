## tokenizes: tokens

```
class[7,12] name[13,14] {[15,16] import[25,31] ([31,32] )[32,33] {[34,35] }[44,45] }[52,53] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body: ClassDeclaration[7,53]
    id: Identifier[13,14] name="A"
    body: ClassBody[15,53]
      body: MethodDefinition[25,45] kind="method"
        key: Identifier[25,31] name="import"
        value: FunctionExpression[31,45]
          body: BlockStatement[34,45]
```

## prints {"mode":"beautify"}: code

```
class A {
  import() {}
}
```

## prints {"mode":"minify"}: code

```
class A{import(){}}
```

## prints {"mode":"copy"}: code

```

      class A {
        import() {
        }
      }
    
```
